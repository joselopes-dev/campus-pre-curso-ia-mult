import assert from 'node:assert/strict';
import http from 'node:http';
import { PGlite } from '@electric-sql/pglite';
import type pg from 'pg';
import { applyMigrationsAndSeed } from '../src/db/migrate.ts';
import { db } from '../src/server/db.ts';
import { createExpressApp } from '../src/server/app.ts';

type QueryHook = (
  sql: string,
  params: any[] | undefined,
  proceed: () => Promise<{ rows: any[]; rowCount: number | null }>
) => Promise<{ rows: any[]; rowCount: number | null }>;

class PGlitePoolAdapter {
  private pglite: PGlite;
  private hook: QueryHook | null = null;

  constructor(pglite: PGlite) {
    this.pglite = pglite;
  }

  setQueryHook(hook: QueryHook | null) {
    this.hook = hook;
  }

  private async runRawQuery(sql: string, params?: any[]): Promise<{ rows: any[]; rowCount: number | null }> {
    const cleanSql = sql.replace(/CREATE EXTENSION IF NOT EXISTS "pgcrypto";/gi, '');
    const execImpl = async () => {
      const hasParams = Array.isArray(params) && params.length > 0;
      const isMultiOrPlpgsql =
        !hasParams &&
        (/\bDO\s+\$\$/i.test(cleanSql) ||
          cleanSql
            .split(';')
            .map((s) => s.trim())
            .filter(Boolean).length > 1);

      if (isMultiOrPlpgsql) {
        const results = await this.pglite.exec(cleanSql);
        const last = results[results.length - 1];
        return {
          rows: last?.rows || [],
          rowCount: last?.affectedRows ?? (last?.rows?.length ?? 0),
        };
      }

      const res = await this.pglite.query(cleanSql, params);
      return {
        rows: res.rows as any[],
        rowCount: res.affectedRows ?? res.rows.length,
      };
    };

    if (this.hook) {
      return this.hook(cleanSql, params, execImpl);
    }
    return execImpl();
  }

  async query(sql: string, params?: any[]) {
    return this.runRawQuery(sql, params);
  }

  async connect() {
    const self = this;
    return {
      async query(sql: string, params?: any[]) {
        return self.runRawQuery(sql, params);
      },
      release() {
        // no-op para PGlite em memória
      },
    };
  }

  async end() {
    // no-op gerenciado pelo ciclo do teste
  }
}

async function httpRequest(
  baseUrl: string,
  method: string,
  path: string,
  options?: {
    cookie?: string;
    body?: any;
  }
): Promise<{ status: number; json: any; text: string }> {
  const headers: Record<string, string> = {};
  if (options?.cookie) {
    headers['Cookie'] = options.cookie;
  }
  let bodyStr: string | undefined;
  if (options?.body !== undefined) {
    headers['Content-Type'] = 'application/json';
    bodyStr = JSON.stringify(options.body);
  }

  const res = await fetch(`${baseUrl}${path}`, {
    method,
    headers,
    body: bodyStr,
  });

  const text = await res.text();
  let json: any = null;
  try {
    json = text ? JSON.parse(text) : null;
  } catch {
    json = null;
  }
  return { status: res.status, json, text };
}

async function runSuite() {
  const pglite = new PGlite();
  const poolAdapter = new PGlitePoolAdapter(pglite);
  const pgPoolCast = poolAdapter as unknown as pg.Pool;

  db.configureTestPostgresPool(pgPoolCast, { renderMode: true });
  db.resetMemoryStoreForTest();

  // Executa migrations 001..004 e seed idempotente inicial no PGlite
  const migrationClient = await poolAdapter.connect();
  try {
    await migrationClient.query('BEGIN');
    await applyMigrationsAndSeed(migrationClient);
    await migrationClient.query('COMMIT');
  } finally {
    migrationClient.release();
  }

  const app = createExpressApp();
  const server = http.createServer(app);
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  const address = server.address();
  assert(address && typeof address === 'object', 'Falha ao obter porta efêmera do servidor HTTP de teste');
  const baseUrl = `http://127.0.0.1:${address.port}`;

  const originalAdminEmail = process.env.ADMIN_EMAIL;
  process.env.ADMIN_EMAIL = 'admin-e2e@camposia.edu.br';

  const results: Array<{ id: number; name: string; status: 'PASS' }> = [];
  const recordPass = (id: number, name: string) => {
    results.push({ id, name, status: 'PASS' });
    console.log(`✅ [Cenário ${id}] ${name}`);
  };

  try {
    // Criar usuários admin e aluno no PostgreSQL de teste
    const adminUser = await db.upsertGoogleUser({
      googleSub: 'sub-admin-e2e',
      email: 'admin-e2e@camposia.edu.br',
      name: 'Administrador E2E',
    });
    assert.equal(adminUser.role, 'administrador');
    const adminToken = await db.createSession(adminUser.id, '127.0.0.1', 'test-runner');
    const adminCookie = `lms_session=${adminToken}`;

    const studentUser = await db.upsertGoogleUser({
      googleSub: 'sub-student-e2e',
      email: 'aluno-e2e@camposia.edu.br',
      name: 'Estudante E2E',
    });
    assert.equal(studentUser.role, 'aluno');
    const studentToken = await db.createSession(studentUser.id, '127.0.0.1', 'test-runner');
    const studentCookie = `lms_session=${studentToken}`;

    // =========================================================================
    // CENÁRIO 1: Admin cria um novo curso
    // =========================================================================
    // Confirma RBAC: aluno não pode criar curso
    const forbiddenCourseRes = await httpRequest(baseUrl, 'POST', '/api/v1/admin/courses', {
      cookie: studentCookie,
      body: { id: 'curso-proibido', title: 'Proibido', shortTitle: 'Proibido', description: 'Teste RBAC' },
    });
    assert.equal(forbiddenCourseRes.status, 403);

    const createCourseRes = await httpRequest(baseUrl, 'POST', '/api/v1/admin/courses', {
      cookie: adminCookie,
      body: {
        title: 'Curso Técnico de Nível Médio em Logística',
        shortTitle: 'Logística',
        badge: 'LOG',
        description: 'Pré-curso técnico dinâmico para validação de persistência em PostgreSQL.',
        accentColor: 'teal',
        officialMatrixReference: 'Matriz Teste Logística CETAM',
      },
    });
    assert.equal(createCourseRes.status, 201, `Esperado 201 ao criar curso, obtido ${createCourseRes.status}: ${createCourseRes.text}`);
    const dynamicCourseId: string = createCourseRes.json.course.id;
    assert(dynamicCourseId.startsWith('curso-logistica-'), `ID dinâmico inesperado: ${dynamicCourseId}`);
    recordPass(1, 'Admin cria novo curso via API');

    // =========================================================================
    // CENÁRIO 2: Admin adiciona um módulo ao novo curso
    // =========================================================================
    const createModuleRes = await httpRequest(baseUrl, 'POST', `/api/v1/admin/courses/${dynamicCourseId}/modules`, {
      cookie: adminCookie,
      body: {
        code: 'MOD-LOG-I',
        title: 'Módulo I — Operações Logísticas',
        subtitle: 'Cadeia de Suprimentos e Armazenagem',
        description: 'Fundamentos operacionais de logística e controle de estoques.',
        isSingleStage: false,
      },
    });
    assert.equal(createModuleRes.status, 201, `Esperado 201 ao criar módulo, obtido ${createModuleRes.status}: ${createModuleRes.text}`);
    const dynamicModuleId = Number(createModuleRes.json.module.id);
    assert(dynamicModuleId >= 1);
    assert.equal(createModuleRes.json.module.courseId, dynamicCourseId);
    recordPass(2, 'Admin adiciona módulo ao novo curso');

    // =========================================================================
    // CENÁRIO 3: Admin adiciona um componente curricular ao novo curso/módulo
    // =========================================================================
    const createDiscRes = await httpRequest(baseUrl, 'POST', `/api/v1/admin/courses/${dynamicCourseId}/disciplines`, {
      cookie: adminCookie,
      body: {
        moduleId: dynamicModuleId,
        code: 'LOG-01',
        title: 'Gestão de Estoques e Armazenagem',
        summary: 'Gestão de inventário, curva ABC, FIFO/FEFO e indicadores logísticos.',
        competencies: ['Classificação ABC', 'Endereçamento WMS', 'Inventário Cíclico'],
        localMaterialPath: '/cursos/logistica/01-estoques',
      },
    });
    assert.equal(createDiscRes.status, 201, `Esperado 201 ao criar disciplina, obtido ${createDiscRes.status}: ${createDiscRes.text}`);
    const dynamicDiscId: string = createDiscRes.json.discipline.id;
    assert.equal(createDiscRes.json.discipline.courseId, dynamicCourseId);
    assert.equal(createDiscRes.json.discipline.moduleId, dynamicModuleId);
    assert.equal(createDiscRes.json.discipline.hours, 10);
    recordPass(3, 'Admin adiciona componente curricular (10h) ao novo módulo/curso');

    // =========================================================================
    // CENÁRIO 4: Persistência real dos registros no PostgreSQL
    // =========================================================================
    const pgCourse = await poolAdapter.query('SELECT * FROM courses WHERE id = $1', [dynamicCourseId]);
    assert.equal(pgCourse.rows.length, 1);
    assert.equal(pgCourse.rows[0].short_title, 'Logística');

    const pgModule = await poolAdapter.query(
      'SELECT * FROM course_modules WHERE course_id = $1 AND id = $2',
      [dynamicCourseId, dynamicModuleId]
    );
    assert.equal(pgModule.rows.length, 1);
    assert.equal(pgModule.rows[0].code, createModuleRes.json.module.code);
    assert.equal(pgModule.rows[0].title, 'Módulo I — Operações Logísticas');

    const pgDisc = await poolAdapter.query('SELECT * FROM disciplines WHERE id = $1', [dynamicDiscId]);
    assert.equal(pgDisc.rows.length, 1);
    assert.equal(pgDisc.rows[0].course_id, dynamicCourseId);
    assert.equal(Number(pgDisc.rows[0].module_id), dynamicModuleId);
    assert.equal(Number(pgDisc.rows[0].hours), 10);

    const pgLessons = await poolAdapter.query('SELECT * FROM lessons WHERE discipline_id = $1', [dynamicDiscId]);
    assert.equal(pgLessons.rows.length, 1);
    recordPass(4, 'Persistência confirmada diretamente nas tabelas PostgreSQL');

    // =========================================================================
    // CENÁRIO 5: Simulação de reinicialização do servidor
    // =========================================================================
    db.resetMemoryStoreForTest();
    // Garante que sem sync do PG o memoryStore limpo volta apenas aos 110 componentes estáticos
    assert.equal(db.getAllDisciplines().length, 110, 'Antes da sincronização pós-restart memoryStore deve ter apenas os 110 seeds estáticos');
    assert.equal(db.findDiscipline(dynamicDiscId), undefined, 'Disciplina dinâmica não deve existir em memória antes da hidratação');
    recordPass(5, 'Simulação de reinicialização do servidor (memoryStore zerado)');

    // =========================================================================
    // CENÁRIO 6: Recuperação completa de curso, módulo, disciplina e sessão após restart
    // =========================================================================
    const meAfterRestart = await httpRequest(baseUrl, 'GET', '/api/v1/auth/me', { cookie: adminCookie });
    assert.equal(meAfterRestart.status, 200);
    assert.equal(meAfterRestart.json.user.email, 'admin-e2e@camposia.edu.br');

    const coursesAfterRestart = await httpRequest(baseUrl, 'GET', '/api/v1/curriculum/courses');
    assert.equal(coursesAfterRestart.status, 200);
    assert.equal(coursesAfterRestart.json.courses.length, 7, 'Deve recuperar 6 cursos nativos + 1 curso dinâmico sem duplicidade');
    const recoveredCourseSummary = coursesAfterRestart.json.courses.find((c: any) => c.id === dynamicCourseId);
    assert(recoveredCourseSummary, 'Curso dinâmico deve estar na listagem após restart');
    assert.equal(recoveredCourseSummary.totalModules, 1);
    assert.equal(recoveredCourseSummary.totalDisciplines, 1);
    assert.equal(recoveredCourseSummary.totalHours, 10);

    const courseDetailRes = await httpRequest(baseUrl, 'GET', `/api/v1/curriculum/courses/${dynamicCourseId}`);
    assert.equal(courseDetailRes.status, 200);
    assert.equal(courseDetailRes.json.modules.length, 1);
    assert.equal(courseDetailRes.json.modules[0].id, dynamicModuleId);
    assert.equal(courseDetailRes.json.disciplines.length, 1);
    assert.equal(courseDetailRes.json.disciplines[0].id, dynamicDiscId);
    assert.equal(courseDetailRes.json.disciplines[0].moduleId, dynamicModuleId);

    const discDetailRes = await httpRequest(baseUrl, 'GET', `/api/v1/curriculum/disciplines/${dynamicDiscId}`);
    assert.equal(discDetailRes.status, 200);
    assert.equal(discDetailRes.json.discipline.courseId, dynamicCourseId);

    const lessonsAfterRestart = await httpRequest(baseUrl, 'GET', `/api/v1/curriculum/disciplines/${dynamicDiscId}/lessons`);
    assert.equal(lessonsAfterRestart.status, 200);
    assert.equal(lessonsAfterRestart.json.lessons.length, 1);
    assert.equal(lessonsAfterRestart.json.lessons[0].steps.length, 5);

    const adminCoursesAfterRestart = await httpRequest(baseUrl, 'GET', '/api/v1/admin/courses', { cookie: adminCookie });
    assert.equal(adminCoursesAfterRestart.status, 200);
    assert.equal(adminCoursesAfterRestart.json.courses.length, 7);
    recordPass(6, 'Recuperação de curso, módulo, componente e aulas do PostgreSQL após restart');

    // =========================================================================
    // CENÁRIO 7: Preservação de cursos/dados anteriores e edições administrativas na re-migração
    // =========================================================================
    const editedTitle = 'Curso Técnico em Turismo — Edição Admin Preservada';
    const editRes = await httpRequest(baseUrl, 'PUT', '/api/v1/admin/courses/curso-turismo', {
      cookie: adminCookie,
      body: { title: editedTitle },
    });
    assert.equal(editRes.status, 200);
    assert.equal(editRes.json.course.title, editedTitle);

    // Simula novo deploy rodando `npm run migrate` novamente
    const remigClient = await poolAdapter.connect();
    try {
      await remigClient.query('BEGIN');
      await applyMigrationsAndSeed(remigClient);
      await remigClient.query('COMMIT');
    } finally {
      remigClient.release();
    }

    db.resetMemoryStoreForTest();
    const afterRemigCourses = await httpRequest(baseUrl, 'GET', '/api/v1/curriculum/courses');
    assert.equal(afterRemigCourses.status, 200);
    assert.equal(afterRemigCourses.json.courses.length, 7);
    const turismoAfterRemig = afterRemigCourses.json.courses.find((c: any) => c.id === 'curso-turismo');
    assert.equal(turismoAfterRemig.title, editedTitle, 'applyMigrationsAndSeed não pode sobrescrever edição administrativa');
    const dynamicAfterRemig = afterRemigCourses.json.courses.find((c: any) => c.id === dynamicCourseId);
    assert(dynamicAfterRemig, 'Curso dinâmico deve permanecer preservado após re-migração');

    // Restaura título original do curso de Turismo
    await httpRequest(baseUrl, 'PUT', '/api/v1/admin/courses/curso-turismo', {
      cookie: adminCookie,
      body: { title: 'CURSO TÉCNICO DE NÍVEL MÉDIO EM TURISMO — PRÉ-CURSO CAMPUS IA' },
    });
    recordPass(7, 'Preservação dos 6 cursos anteriores e edições admin após re-migração');

    // =========================================================================
    // CENÁRIO 8: Falha de conexão com PostgreSQL (sem fallback silencioso)
    // =========================================================================
    // 8a) Pool ausente em ambiente Render
    db.configureTestPostgresPool(null, { renderMode: true });
    const healthDegraded = await httpRequest(baseUrl, 'GET', '/api/health');
    assert.equal(healthDegraded.status, 200);
    assert.equal(healthDegraded.json.status, 'degraded');
    assert.equal(healthDegraded.json.database.postgres.connected, false);

    const coursesUnavailable = await httpRequest(baseUrl, 'GET', '/api/v1/curriculum/courses');
    assert.equal(coursesUnavailable.status, 503);
    assert.equal(coursesUnavailable.json.code, 'DATABASE_UNAVAILABLE');

    const meUnavailable = await httpRequest(baseUrl, 'GET', '/api/v1/auth/me', { cookie: studentCookie });
    assert.equal(meUnavailable.status, 503);
    assert.equal(meUnavailable.json.code, 'DATABASE_UNAVAILABLE');

    // 8b) Pool ativo mas recusando conexão (ECONNREFUSED)
    db.configureTestPostgresPool(pgPoolCast, { renderMode: true });
    db.resetMemoryStoreForTest();
    poolAdapter.setQueryHook(async () => {
      const err: any = new Error('connect ECONNREFUSED 127.0.0.1:5432');
      err.code = 'ECONNREFUSED';
      throw err;
    });
    const refusedRes = await httpRequest(baseUrl, 'GET', '/api/v1/curriculum/courses');
    assert.equal(refusedRes.status, 503);
    assert.equal(refusedRes.json.code, 'DATABASE_UNAVAILABLE');

    const refusedAdminCreate = await httpRequest(baseUrl, 'POST', '/api/v1/admin/courses', {
      cookie: adminCookie,
      body: { id: 'curso-falha', title: 'Falha', shortTitle: 'Falha', description: 'Teste' },
    });
    assert.equal(refusedAdminCreate.status, 503);
    poolAdapter.setQueryHook(null);
    recordPass(8, 'Falha de conexão PostgreSQL tratada com HTTP 503 sem fallback silencioso');

    // =========================================================================
    // CENÁRIO 9: Falha de escrita de certificado no PostgreSQL
    // =========================================================================
    // Aluno conclui a única disciplina do curso dinâmico para ficar elegível ao certificado
    const lessonId = `${dynamicDiscId}-aula-1`;
    for (const step of [1, 2, 3]) {
      const stepRes = await httpRequest(baseUrl, 'POST', '/api/v1/progress/step', {
        cookie: studentCookie,
        body: { disciplineId: dynamicDiscId, lessonId, stepNumber: step },
      });
      assert.equal(stepRes.status, 200, `Falha ao concluir etapa ${step}: ${stepRes.text}`);
    }
    const quizRes = await httpRequest(baseUrl, 'POST', '/api/v1/progress/quiz', {
      cookie: studentCookie,
      body: { disciplineId: dynamicDiscId, lessonId, answers: [0, 0, 0] },
    });
    assert.equal(quizRes.status, 200, `Falha ao concluir quiz (etapa 4): ${quizRes.text}`);
    assert.equal(quizRes.json.passed, true);
    const step5Res = await httpRequest(baseUrl, 'POST', '/api/v1/progress/step', {
      cookie: studentCookie,
      body: { disciplineId: dynamicDiscId, lessonId, stepNumber: 5 },
    });
    assert.equal(step5Res.status, 200, `Falha ao concluir etapa 5: ${step5Res.text}`);
    const finalExamRes = await httpRequest(baseUrl, 'POST', `/api/v1/progress/final-exam/${dynamicDiscId}`, {
      cookie: studentCookie,
      body: {
        answers: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      },
    });
    assert.equal(finalExamRes.status, 200);
    assert.equal(finalExamRes.json.passed, true);

    // Injeta falha na escrita de certificado no PostgreSQL
    poolAdapter.setQueryHook(async (sql, _params, proceed) => {
      if (/INSERT\s+INTO\s+certificates/i.test(sql)) {
        const err: any = new Error('simulated PG write error on certificates');
        err.code = '57014';
        throw err;
      }
      return proceed();
    });

    const certFailRes = await httpRequest(baseUrl, 'POST', '/api/v1/certificates/issue', {
      cookie: studentCookie,
      body: { courseId: dynamicCourseId },
    });
    assert.equal(certFailRes.status, 500, `Esperado HTTP 500 na falha de emissão, obtido ${certFailRes.status}`);
    assert.equal(certFailRes.json.code, '57014');

    // Remove falha e confirma que o certificado NÃO foi falsamente salvo no memoryStore nem no PostgreSQL
    poolAdapter.setQueryHook(null);
    const certCheckAfterFail = await httpRequest(baseUrl, 'GET', `/api/v1/certificates/my?courseId=${dynamicCourseId}`, {
      cookie: studentCookie,
    });
    assert.equal(certCheckAfterFail.status, 200);
    assert.equal(certCheckAfterFail.json.certificate, null);

    // Agora emite normalmente, reinicia e valida autenticidade a partir do PG
    const certSuccessRes = await httpRequest(baseUrl, 'POST', '/api/v1/certificates/issue', {
      cookie: studentCookie,
      body: { courseId: dynamicCourseId },
    });
    assert.equal(certSuccessRes.status, 200);
    const issuedCode = certSuccessRes.json.certificate.validationCode;
    assert(issuedCode.startsWith('LOG-2026-'), `Código inesperado: ${issuedCode}`);

    db.resetMemoryStoreForTest();
    const verifyAfterRestart = await httpRequest(baseUrl, 'GET', `/api/v1/certificates/verify/${issuedCode}`);
    assert.equal(verifyAfterRestart.status, 200);
    assert.equal(verifyAfterRestart.json.valid, true);
    assert.equal(verifyAfterRestart.json.certificate.courseId, dynamicCourseId);
    recordPass(9, 'Falha de escrita de certificado tratada com erro real e emissão saudável recuperável após restart');

    // =========================================================================
    // CENÁRIO 10: Falha de escrita e leitura do histórico do Tutor IA no PostgreSQL
    // =========================================================================
    // Verifica que histórico vazio no PG retorna [] sem cair para memoryStore
    const emptyTutorHistory = await httpRequest(baseUrl, 'GET', '/api/v1/tutor/history?courseId=curso-ia', {
      cookie: studentCookie,
    });
    assert.equal(emptyTutorHistory.status, 200);
    assert.deepEqual(emptyTutorHistory.json.history, []);

    // Injeta falha de escrita na tabela chat_messages
    poolAdapter.setQueryHook(async (sql, _params, proceed) => {
      if (/INSERT\s+INTO\s+chat_messages/i.test(sql)) {
        const err: any = new Error('simulated PG write failure on chat_messages');
        err.code = '53100';
        throw err;
      }
      return proceed();
    });

    const tutorWriteFailRes = await httpRequest(baseUrl, 'POST', '/api/v1/tutor/chat', {
      cookie: studentCookie,
      body: {
        message: 'Qual a definição de aprendizado supervisionado?',
        courseId: 'curso-ia',
        disciplineId: 'disc-01',
      },
    });
    assert.equal(tutorWriteFailRes.status, 500, `Esperado HTTP 500 ao falhar persistência do Tutor IA, obtido ${tutorWriteFailRes.status}: ${tutorWriteFailRes.text}`);
    assert.equal(tutorWriteFailRes.json.code, '53100');

    poolAdapter.setQueryHook(null);
    const tutorHistoryAfterFail = await httpRequest(baseUrl, 'GET', '/api/v1/tutor/history?courseId=curso-ia', {
      cookie: studentCookie,
    });
    assert.equal(tutorHistoryAfterFail.status, 200);
    assert.deepEqual(tutorHistoryAfterFail.json.history, [], 'Mensagem que falhou no PG não pode aparecer no memoryStore');

    // Testa também escrita real + restart no Tutor IA e Orientador Vocacional
    await db.addChatMessage({
      userId: studentUser.id,
      courseId: 'curso-ia',
      disciplineId: 'disc-01',
      role: 'user',
      content: 'Mensagem persistida antes do restart',
      sources: [],
    });
    const vocCreated = await db.createVocationalSession(studentUser.id, 'Olá! Vamos iniciar.');
    db.resetMemoryStoreForTest();

    const tutorRecovered = await httpRequest(baseUrl, 'GET', '/api/v1/tutor/history?courseId=curso-ia', {
      cookie: studentCookie,
    });
    assert.equal(tutorRecovered.status, 200);
    assert.equal(tutorRecovered.json.history.length, 1);
    assert.equal(tutorRecovered.json.history[0].content, 'Mensagem persistida antes do restart');

    const vocCompleted = await db.completeVocationalSession(vocCreated.session.id, studentUser.id, {
      profileTitle: 'Perfil Analítico e Tecnológico',
      mainInterests: ['Inteligência Artificial', 'Sistemas Computacionais'],
      perceivedSkills: ['Raciocínio lógico', 'Resolução de problemas'],
      workPreferences: ['Ambiente colaborativo e orientado a projetos'],
      compatibleAreas: ['Inteligência Artificial', 'Informática'],
      recommendedProfessions: [
        {
          name: 'Técnico em Inteligência Artificial',
          justification: 'Afinidade lógica e computacional.',
        },
        {
          name: 'Técnico em Informática',
          justification: 'Forte aderência a desenvolvimento e sistemas.',
        },
      ],
      studyPaths: ['Pré-Curso Técnico em IA (200h)', 'Pré-Curso Técnico em Informática (200h)'],
      disclaimer: 'Orientação consultiva educacional.',
    });
    assert(vocCompleted && vocCompleted.status === 'completed', 'completeVocationalSession deve funcionar após restart via UPDATE RETURNING');
    recordPass(10, 'Falha de escrita no Tutor IA tratada corretamente e recuperação pós-restart validada');

    // =========================================================================
    // CENÁRIO 11: Funcionamento normal em modo local (memoryStore)
    // =========================================================================
    db.configureTestPostgresPool(null, { renderMode: false });
    db.resetMemoryStoreForTest();

    const localHealth = await httpRequest(baseUrl, 'GET', '/api/health');
    assert.equal(localHealth.status, 200);
    assert.equal(localHealth.json.status, 'ok');
    assert.equal(localHealth.json.database.isRenderEnvironment, false);

    const localAdmin = await db.upsertGoogleUser({
      googleSub: 'sub-local-admin',
      email: 'admin-e2e@camposia.edu.br',
      name: 'Admin Local',
    });
    const localAdminCookie = `lms_session=${await db.createSession(localAdmin.id, '127.0.0.1', 'test-local')}`;
    const localStudent = await db.upsertGoogleUser({
      googleSub: 'sub-local-student',
      email: 'aluno-local@camposia.edu.br',
      name: 'Aluno Local',
    });
    const localStudentCookie = `lms_session=${await db.createSession(localStudent.id, '127.0.0.1', 'test-local')}`;

    const localCourseRes = await httpRequest(baseUrl, 'POST', '/api/v1/admin/courses', {
      cookie: localAdminCookie,
      body: {
        title: 'Curso Local em Memória',
        shortTitle: 'Local',
        description: 'Validação completa de memoryStore local.',
      },
    });
    assert.equal(localCourseRes.status, 201);
    const localCourseId: string = localCourseRes.json.course.id;

    const localModRes = await httpRequest(baseUrl, 'POST', `/api/v1/admin/courses/${localCourseId}/modules`, {
      cookie: localAdminCookie,
      body: { code: 'MOD-L1', title: 'Módulo Local', subtitle: 'Sub', description: 'Desc' },
    });
    assert.equal(localModRes.status, 201);

    const localDiscRes = await httpRequest(baseUrl, 'POST', `/api/v1/admin/courses/${localCourseId}/disciplines`, {
      cookie: localAdminCookie,
      body: {
        moduleId: localModRes.json.module.id,
        code: 'LOC-01',
        title: 'Disciplina Local',
        summary: 'Resumo local',
      },
    });
    assert.equal(localDiscRes.status, 201);
    const localDiscId = localDiscRes.json.discipline.id;
    for (const s of [1, 2, 3]) {
      const r = await httpRequest(baseUrl, 'POST', '/api/v1/progress/step', {
        cookie: localStudentCookie,
        body: { disciplineId: localDiscId, lessonId: `${localDiscId}-aula-1`, stepNumber: s },
      });
      assert.equal(r.status, 200);
    }
    const localQuiz = await httpRequest(baseUrl, 'POST', '/api/v1/progress/quiz', {
      cookie: localStudentCookie,
      body: { disciplineId: localDiscId, lessonId: `${localDiscId}-aula-1`, answers: [0, 0, 0] },
    });
    assert.equal(localQuiz.status, 200);
    assert.equal(localQuiz.json.passed, true);
    const localStep5 = await httpRequest(baseUrl, 'POST', '/api/v1/progress/step', {
      cookie: localStudentCookie,
      body: { disciplineId: localDiscId, lessonId: `${localDiscId}-aula-1`, stepNumber: 5 },
    });
    assert.equal(localStep5.status, 200);
    const localExam = await httpRequest(baseUrl, 'POST', `/api/v1/progress/final-exam/${localDiscId}`, {
      cookie: localStudentCookie,
      body: { answers: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
    });
    assert.equal(localExam.status, 200);
    assert.equal(localExam.json.passed, true);

    const localCert = await httpRequest(baseUrl, 'POST', '/api/v1/certificates/issue', {
      cookie: localStudentCookie,
      body: { courseId: localCourseId },
    });
    assert.equal(localCert.status, 200);
    recordPass(11, 'Funcionamento normal completo do memoryStore em ambiente local');

    // =========================================================================
    // CENÁRIO 12: Funcionamento normal dos 6 cursos nativos no PostgreSQL
    // =========================================================================
    db.configureTestPostgresPool(pgPoolCast, { renderMode: true });
    db.resetMemoryStoreForTest();

    const sixCoursesRes = await httpRequest(baseUrl, 'GET', '/api/v1/curriculum/courses');
    assert.equal(sixCoursesRes.status, 200);
    const expectedNativeCourses: Array<{ id: string; disciplines: number; hours: number; sampleDiscId: string }> = [
      { id: 'curso-ia', disciplines: 20, hours: 200, sampleDiscId: 'disc-01' },
      { id: 'curso-analises-clinicas', disciplines: 20, hours: 200, sampleDiscId: 'ac-disc-01' },
      { id: 'curso-recursos-humanos', disciplines: 16, hours: 160, sampleDiscId: 'rh-disc-01' },
      { id: 'curso-turismo', disciplines: 15, hours: 150, sampleDiscId: 'tur-disc-01' },
      { id: 'curso-informatica', disciplines: 20, hours: 200, sampleDiscId: 'info-disc-01' },
      { id: 'curso-jogos-digitais', disciplines: 19, hours: 190, sampleDiscId: 'jd-disc-01' },
    ];

    let totalNativeDiscs = 0;
    let iaSampleLessonId = '';
    for (const expected of expectedNativeCourses) {
      const found = sixCoursesRes.json.courses.find((c: any) => c.id === expected.id);
      assert(found, `Curso nativo ${expected.id} ausente`);
      assert.equal(found.totalDisciplines, expected.disciplines, `${expected.id}: totalDisciplines divergente`);
      assert.equal(found.totalHours, expected.hours, `${expected.id}: totalHours divergente`);
      assert(
        typeof found.officialMatrixReference === 'string' &&
          found.officialMatrixReference.includes('Matriz Curricular CETAM'),
        `${expected.id}: officialMatrixReference deve conter Matriz Curricular CETAM`
      );
      totalNativeDiscs += found.totalDisciplines;

      const detail = await httpRequest(baseUrl, 'GET', `/api/v1/curriculum/courses/${expected.id}`);
      assert.equal(detail.status, 200);
      assert.equal(detail.json.disciplines.length, expected.disciplines);
      for (const d of detail.json.disciplines) {
        assert.equal(d.hours, 10, `${expected.id} (${d.id}): carga horária deve ser 10h`);
      }

      const sampleLessons = await httpRequest(baseUrl, 'GET', `/api/v1/curriculum/disciplines/${expected.sampleDiscId}/lessons`);
      assert.equal(sampleLessons.status, 200);
      assert(sampleLessons.json.lessons.length > 0, `Aulas ausentes em ${expected.sampleDiscId}`);
      const sampleLessonId = sampleLessons.json.lessons[0].id;
      if (expected.id === 'curso-ia') {
        iaSampleLessonId = sampleLessonId;
      }

      const quizRes = await httpRequest(
        baseUrl,
        'GET',
        `/api/v1/curriculum/disciplines/${expected.sampleDiscId}/lessons/${sampleLessonId}/quiz`
      );
      assert.equal(quizRes.status, 200);
      assert(Array.isArray(quizRes.json.questions) && quizRes.json.questions.length > 0, `Quiz ausente em ${expected.sampleDiscId}`);
    }
    assert.equal(totalNativeDiscs, 110, 'Os 6 cursos nativos devem somar 110 componentes curriculares');

    // Valida estrutura modular, materiais físicos, trabalhos acadêmicos e vídeo pendente em curso-jogos-digitais
    const jdDetailRes = await httpRequest(baseUrl, 'GET', '/api/v1/curriculum/courses/curso-jogos-digitais');
    assert.equal(jdDetailRes.status, 200);
    assert.equal(jdDetailRes.json.modules.length, 3);
    assert.equal(jdDetailRes.json.modules[0].total_hours, 70);
    assert.equal(jdDetailRes.json.modules[1].total_hours, 70);
    assert.equal(jdDetailRes.json.modules[2].total_hours, 50);
    assert.equal(jdDetailRes.json.totalHours, 190);

    for (const disc of jdDetailRes.json.disciplines) {
      const filesRes = await httpRequest(baseUrl, 'GET', `/api/v1/curriculum/disciplines/${disc.id}/files`);
      assert.equal(filesRes.status, 200);
      const fileNames = (filesRes.json.files || []).map((f: any) => f.name);
      assert(fileNames.some((n: string) => n.startsWith('apostila-aula-') && n.endsWith('.pdf')), `Apostila PDF ausente em ${disc.id}`);
      assert(fileNames.some((n: string) => n.startsWith('slides-aula-') && n.endsWith('.pdf')), `Slides PDF ausente em ${disc.id}`);
      assert(fileNames.includes('material-estudo.txt'), `material-estudo.txt ausente em ${disc.id}`);
    }

    const jdWorksRes = await httpRequest(baseUrl, 'GET', '/api/v1/academic-works?courseId=curso-jogos-digitais');
    assert.equal(jdWorksRes.status, 200);
    assert.equal(jdWorksRes.json.works.length, 4);

    // Avança progresso apenas em curso-ia e valida isolamento completo nos outros 5 cursos
    const iaStep1 = await httpRequest(baseUrl, 'POST', '/api/v1/progress/step', {
      cookie: studentCookie,
      body: { disciplineId: 'disc-01', lessonId: iaSampleLessonId, stepNumber: 1 },
    });
    assert.equal(iaStep1.status, 200);

    for (const otherId of [
      'curso-analises-clinicas',
      'curso-recursos-humanos',
      'curso-turismo',
      'curso-informatica',
      'curso-jogos-digitais',
    ]) {
      const otherProg = await httpRequest(baseUrl, 'GET', `/api/v1/progress?courseId=${otherId}`, {
        cookie: studentCookie,
      });
      assert.equal(otherProg.status, 200);
      assert.equal(otherProg.json.completedDisciplinesCount, 0);
      assert.equal(otherProg.json.overallPercent, 0);
      assert.equal(otherProg.json.hoursCompleted, 0);
    }

    // Valida quiz e avaliação final em jd-disc-01 mantendo isolamento dos demais cursos
    for (const stepNum of [1, 2, 3]) {
      const st = await httpRequest(baseUrl, 'POST', '/api/v1/progress/step', {
        cookie: studentCookie,
        body: { disciplineId: 'jd-disc-01', lessonId: 'jd-disc-01-aula-1', stepNumber: stepNum },
      });
      assert.equal(st.status, 200);
    }
    const jdQuiz = await httpRequest(baseUrl, 'POST', '/api/v1/progress/quiz', {
      cookie: studentCookie,
      body: { disciplineId: 'jd-disc-01', lessonId: 'jd-disc-01-aula-1', answers: [0, 1, 2] },
    });
    assert.equal(jdQuiz.status, 200);
    assert.equal(jdQuiz.json.passed, true);
    const jdStep5 = await httpRequest(baseUrl, 'POST', '/api/v1/progress/step', {
      cookie: studentCookie,
      body: { disciplineId: 'jd-disc-01', lessonId: 'jd-disc-01-aula-1', stepNumber: 5 },
    });
    assert.equal(jdStep5.status, 200);
    const jdFinal = await httpRequest(baseUrl, 'POST', '/api/v1/progress/final-exam/jd-disc-01', {
      cookie: studentCookie,
      body: { answers: [0, 1, 2, 0, 0, 0, 0, 0, 0, 0] },
    });
    assert.equal(jdFinal.status, 200);
    assert.equal(jdFinal.json.passed, true);
    assert.equal(jdFinal.json.score, 10);

    const jdProgAfter = await httpRequest(baseUrl, 'GET', '/api/v1/progress?courseId=curso-jogos-digitais', {
      cookie: studentCookie,
    });
    assert.equal(jdProgAfter.status, 200);
    assert.equal(jdProgAfter.json.completedDisciplinesCount, 1);
    assert.equal(jdProgAfter.json.hoursCompleted, 10);

    const infoProgAfter = await httpRequest(baseUrl, 'GET', '/api/v1/progress?courseId=curso-informatica', {
      cookie: studentCookie,
    });
    assert.equal(infoProgAfter.status, 200);
    assert.equal(infoProgAfter.json.completedDisciplinesCount, 0);

    recordPass(12, 'Funcionamento normal, referência CETAM, carga horária (110x10h), materiais e isolamento dos 6 cursos nativos');

    console.log(`\n🎉 TODOS OS ${results.length}/12 CENÁRIOS OBRIGATÓRIOS PASSARAM COM SUCESSO!`);
  } finally {
    if (originalAdminEmail === undefined) {
      delete process.env.ADMIN_EMAIL;
    } else {
      process.env.ADMIN_EMAIL = originalAdminEmail;
    }
    await new Promise<void>((resolve) => server.close(() => resolve()));
    await pglite.close().catch(() => undefined);
  }
}

runSuite().catch((err) => {
  console.error('❌ Falha na suíte de testes de persistência e paridade PostgreSQL:', err);
  process.exit(1);
});
