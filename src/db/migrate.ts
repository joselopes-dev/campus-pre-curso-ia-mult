import pg from 'pg';
import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import {
  COURSES,
  ALL_MODULES,
  ALL_DISCIPLINES,
  AI_COURSE_ID,
  PRE_COURSE_DISCIPLINE_HOURS,
  getDisciplineLessons,
} from './seed-data.ts';
import {
  INITIAL_ACADEMIC_WORKS,
  CLINICAL_ACADEMIC_WORKS,
  HR_ACADEMIC_WORKS,
  TOURISM_ACADEMIC_WORKS,
  INFORMATICA_ACADEMIC_WORKS,
  JOGOS_DIGITAIS_ACADEMIC_WORKS,
} from './academic-works-seed.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Carrega .env
dotenv.config();

const connectionString = process.env.DATABASE_URL;

// Detecção do ambiente de execução Render.com
const isRenderEnvironment = Boolean(
  process.env.RENDER === 'true' ||
  Boolean(process.env.RENDER_SERVICE_ID) ||
  process.env.IS_RENDER === 'true' ||
  process.env.FORCE_MIGRATE === 'true'
);

export interface MigrationQueryClient {
  query: (text: string, params?: any[]) => Promise<{ rows: any[]; rowCount?: number | null }>;
}

export async function applyMigrationsAndSeed(client: MigrationQueryClient) {
  // Executa arquivo SQL 001
  const migrationSqlPath = path.join(__dirname, 'migrations', '001_initial_schema.sql');
  if (fs.existsSync(migrationSqlPath)) {
    const sql = fs.readFileSync(migrationSqlPath, 'utf8');
    await client.query(sql);
    console.log('✅ [Migrate] 001_initial_schema.sql aplicado.');
  }

  // Executa arquivo SQL 002 (Orientador Vocacional IA - aditivo e não destrutivo)
  const migration002Path = path.join(__dirname, 'migrations', '002_vocational_counselor.sql');
  if (fs.existsSync(migration002Path)) {
    const sql002 = fs.readFileSync(migration002Path, 'utf8');
    await client.query(sql002);
    console.log('✅ [Migrate] 002_vocational_counselor.sql aplicado.');
  }

  // Executa arquivo SQL 003 (Trabalhos Acadêmicos - aditivo e não destrutivo)
  const migration003Path = path.join(__dirname, 'migrations', '003_academic_works.sql');
  if (fs.existsSync(migration003Path)) {
    const sql003 = fs.readFileSync(migration003Path, 'utf8');
    await client.query(sql003);
    console.log('✅ [Migrate] 003_academic_works.sql aplicado.');
  }

  // Executa arquivo SQL 004 (Arquitetura Multi-Cursos - estritamente aditiva e não destrutiva)
  const migration004Path = path.join(__dirname, 'migrations', '004_multi_courses.sql');
  if (fs.existsSync(migration004Path)) {
    const sql004 = fs.readFileSync(migration004Path, 'utf8');
    await client.query(sql004);
    console.log('✅ [Migrate] 004_multi_courses.sql aplicado.');
  }

  // Seed inicial dos trabalhos acadêmicos (preservando registros existentes)
  const seedCheck = await client.query('SELECT id FROM academic_works_seed_state WHERE id = 1');
  if (seedCheck.rows.length === 0) {
    const countRes = await client.query('SELECT COUNT(*)::int AS total FROM academic_works');
    if ((countRes.rows[0]?.total ?? 0) === 0) {
      for (const item of INITIAL_ACADEMIC_WORKS) {
        await client.query(
          `INSERT INTO academic_works (id, course_id, title, authors, description, work_url, cover_image_url, created_at, updated_at)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $8)
           ON CONFLICT (id) DO NOTHING`,
          [item.id, item.courseId || AI_COURSE_ID, item.title, item.authors, item.description, item.workUrl, item.coverImageUrl, item.createdAt]
        );
      }
      console.log(`✅ [Migrate] Seed inicial de ${INITIAL_ACADEMIC_WORKS.length} trabalhos acadêmicos de IA inserido.`);
    }
    await client.query('INSERT INTO academic_works_seed_state (id) VALUES (1) ON CONFLICT (id) DO NOTHING');
  }

  // Seed aditivo de trabalhos acadêmicos de Análises Clínicas (apenas se ainda não houver works do curso)
  const clinicalWorksRes = await client.query(
    `SELECT COUNT(*)::int AS total FROM academic_works WHERE course_id = $1`,
    ['curso-analises-clinicas']
  );
  if ((clinicalWorksRes.rows[0]?.total ?? 0) === 0) {
    for (const item of CLINICAL_ACADEMIC_WORKS) {
      await client.query(
        `INSERT INTO academic_works (id, course_id, title, authors, description, work_url, cover_image_url, created_at, updated_at)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $8)
         ON CONFLICT (id) DO NOTHING`,
        [item.id, item.courseId || 'curso-analises-clinicas', item.title, item.authors, item.description, item.workUrl, item.coverImageUrl, item.createdAt]
      );
    }
    console.log(`✅ [Migrate] Seed aditivo de ${CLINICAL_ACADEMIC_WORKS.length} trabalhos de Análises Clínicas inserido.`);
  }

  // Seed aditivo de trabalhos acadêmicos de Recursos Humanos (apenas se ainda não houver works do curso)
  const hrWorksRes = await client.query(
    `SELECT COUNT(*)::int AS total FROM academic_works WHERE course_id = $1`,
    ['curso-recursos-humanos']
  );
  if ((hrWorksRes.rows[0]?.total ?? 0) === 0) {
    for (const item of HR_ACADEMIC_WORKS) {
      await client.query(
        `INSERT INTO academic_works (id, course_id, title, authors, description, work_url, cover_image_url, created_at, updated_at)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $8)
         ON CONFLICT (id) DO NOTHING`,
        [item.id, item.courseId || 'curso-recursos-humanos', item.title, item.authors, item.description, item.workUrl, item.coverImageUrl, item.createdAt]
      );
    }
    console.log(`✅ [Migrate] Seed aditivo de ${HR_ACADEMIC_WORKS.length} trabalhos de Recursos Humanos inserido.`);
  }

  // Seed aditivo de trabalhos acadêmicos de Turismo (apenas se ainda não houver works do curso)
  const tourismWorksRes = await client.query(
    `SELECT COUNT(*)::int AS total FROM academic_works WHERE course_id = $1`,
    ['curso-turismo']
  );
  if ((tourismWorksRes.rows[0]?.total ?? 0) === 0) {
    for (const item of TOURISM_ACADEMIC_WORKS) {
      await client.query(
        `INSERT INTO academic_works (id, course_id, title, authors, description, work_url, cover_image_url, created_at, updated_at)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $8)
         ON CONFLICT (id) DO NOTHING`,
        [item.id, item.courseId || 'curso-turismo', item.title, item.authors, item.description, item.workUrl, item.coverImageUrl, item.createdAt]
      );
    }
    console.log(`✅ [Migrate] Seed aditivo de ${TOURISM_ACADEMIC_WORKS.length} trabalhos de Turismo inserido.`);
  }

  // Seed aditivo de trabalhos acadêmicos de Informática (apenas se ainda não houver works do curso)
  const informaticaWorksRes = await client.query(
    `SELECT COUNT(*)::int AS total FROM academic_works WHERE course_id = $1`,
    ['curso-informatica']
  );
  if ((informaticaWorksRes.rows[0]?.total ?? 0) === 0) {
    for (const item of INFORMATICA_ACADEMIC_WORKS) {
      await client.query(
        `INSERT INTO academic_works (id, course_id, title, authors, description, work_url, cover_image_url, created_at, updated_at)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $8)
         ON CONFLICT (id) DO NOTHING`,
        [item.id, item.courseId || 'curso-informatica', item.title, item.authors, item.description, item.workUrl, item.coverImageUrl, item.createdAt]
      );
    }
    console.log(`✅ [Migrate] Seed aditivo de ${INFORMATICA_ACADEMIC_WORKS.length} trabalhos de Informática inserido.`);
  }

  // Seed aditivo de trabalhos acadêmicos de Programação de Jogos Digitais (apenas se ainda não houver works do curso)
  const jogosWorksRes = await client.query(
    `SELECT COUNT(*)::int AS total FROM academic_works WHERE course_id = $1`,
    ['curso-jogos-digitais']
  );
  if ((jogosWorksRes.rows[0]?.total ?? 0) === 0) {
    for (const item of JOGOS_DIGITAIS_ACADEMIC_WORKS) {
      await client.query(
        `INSERT INTO academic_works (id, course_id, title, authors, description, work_url, cover_image_url, created_at, updated_at)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $8)
         ON CONFLICT (id) DO NOTHING`,
        [item.id, item.courseId || 'curso-jogos-digitais', item.title, item.authors, item.description, item.workUrl, item.coverImageUrl, item.createdAt]
      );
    }
    console.log(`✅ [Migrate] Seed aditivo de ${JOGOS_DIGITAIS_ACADEMIC_WORKS.length} trabalhos de Programação de Jogos Digitais inserido.`);
  }

  // Seed aditivo e idempotente dos cursos (ON CONFLICT DO NOTHING preserva edições feitas pelo admin no painel)
  for (const c of COURSES) {
    await client.query(
      `INSERT INTO courses (id, slug, title, short_title, badge, description, accent_color, official_matrix_reference, discipline_hours, is_active, order_num)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
       ON CONFLICT (id) DO NOTHING`,
      [
        c.id,
        c.slug,
        c.title,
        c.shortTitle,
        c.badge,
        c.description,
        c.accentColor,
        c.officialMatrixReference || null,
        PRE_COURSE_DISCIPLINE_HOURS,
        c.isActive,
        c.order,
      ]
    );
  }

  // Padronização documental aditiva para cursos nativos existentes caso ainda não possuam a referência CETAM
  for (const c of COURSES) {
    if (c.officialMatrixReference && (c.id === 'curso-ia' || c.id === 'curso-informatica')) {
      await client.query(
        `UPDATE courses
         SET official_matrix_reference = $2
         WHERE id = $1
           AND (official_matrix_reference IS NULL OR official_matrix_reference NOT ILIKE '%Matriz Curricular CETAM%')`,
        [c.id, c.officialMatrixReference]
      );
    }
  }

  // Seed aditivo dos módulos por curso (preserva edições/módulos adicionais)
  for (const m of ALL_MODULES) {
    await client.query(
      `INSERT INTO course_modules (id, course_id, code, title, subtitle, description, order_num, is_single_stage)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       ON CONFLICT (course_id, id) DO NOTHING`,
      [
        m.id,
        m.courseId || AI_COURSE_ID,
        m.code || `MOD-${m.id}`,
        m.title,
        m.subtitle,
        m.description,
        m.order,
        Boolean(m.isSingleStage),
      ]
    );
  }

  // Seed aditivo de todos os componentes curriculares (preserva alterações e componentes cadastrados dinamicamente)
  for (const d of ALL_DISCIPLINES) {
    await client.query(
      `INSERT INTO disciplines (id, course_id, order_num, code, module_id, title, hours, summary, competencies, local_material_path)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
       ON CONFLICT (id) DO NOTHING`,
      [
        d.id,
        d.courseId || AI_COURSE_ID,
        d.order,
        d.code,
        d.moduleId,
        d.title,
        PRE_COURSE_DISCIPLINE_HOURS,
        d.summary,
        JSON.stringify(d.competencies),
        d.localMaterialPath,
      ]
    );

    const lessons = getDisciplineLessons(d.id);
    for (const lesson of lessons) {
      await client.query(
        `INSERT INTO lessons (id, discipline_id, order_num, title, summary, steps_config)
         VALUES ($1, $2, $3, $4, $5, $6)
         ON CONFLICT (id) DO NOTHING`,
        [
          lesson.id,
          d.id,
          lesson.order,
          lesson.title,
          lesson.summary,
          JSON.stringify(lesson.steps),
        ]
      );
    }
  }
}

export async function runMigrations() {
  console.log('🔄 [Migrate] Verificando ambiente para migrações do banco...');

  // Conectar e executar migração de banco exclusivamente no Render
  if (!isRenderEnvironment) {
    console.log('ℹ️ [Migrate] Ambiente local detectado. O banco de dados PostgreSQL é conectado exclusivamente no Render. Migração ignorada no ambiente local.');
    return { success: true, reason: 'LOCAL_SKIP_MIGRATE_RENDER_ONLY' };
  }

  if (!connectionString || connectionString.includes('localhost:5432/lms_ia')) {
    console.warn('⚠️ [Migrate] Executando no Render, porém DATABASE_URL não foi definida. Migração ignorada.');
    return { success: false, reason: 'DATABASE_URL_NOT_SET' };
  }

  console.log('🚀 [Migrate] Ambiente Render detectado. Iniciando conexão e migrações no PostgreSQL...');

  const pool = new pg.Pool({
    connectionString,
    ssl: { rejectUnauthorized: false }, // Render PostgreSQL exige SSL com rejectUnauthorized: false
    connectionTimeoutMillis: 10000,
  });

  const client = await pool.connect();

  try {
    console.log('🔌 [Migrate] Conectado ao PostgreSQL com sucesso.');
    await client.query('BEGIN');

    await applyMigrationsAndSeed(client);

    await client.query('COMMIT');
    console.log(`✅ [Migrate] Seed multi-curso concluído (${COURSES.length} cursos, ${ALL_DISCIPLINES.length} componentes curriculares).`);
    return { success: true };
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('❌ [Migrate] Erro ao executar migração:', error);
    throw error;
  } finally {
    client.release();
    await pool.end();
  }
}

// Execução direta via CLI (npm run migrate)
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  runMigrations()
    .then(() => process.exit(0))
    .catch((err) => {
      console.error(err);
      process.exit(1);
    });
}

