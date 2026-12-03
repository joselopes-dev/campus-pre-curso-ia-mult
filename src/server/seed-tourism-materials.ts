import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { TOURISM_DISCIPLINES, TOURISM_COURSE } from '../db/tourism-seed.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const publicRoot = path.resolve(__dirname, '../../public');

/**
 * Gera um PDF 1.4 válido com fonte Helvetica e WinAnsiEncoding sem dependências externas.
 */
function generateValidPDF(title: string, courseHeader: string, pages: Array<{ header: string; text: string }>): Buffer {
  const objects: string[] = [];
  objects.push('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj');

  const kids = pages.map((_, i) => `${3 + i * 3} 0 R`).join(' ');
  objects.push(`2 0 obj\n<< /Type /Pages /Kids [${kids}] /Count ${pages.length} >>\nendobj`);

  const normalizeAscii = (input: string) =>
    input
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^\x20-\x7E\n]/g, ' ');

  pages.forEach((page, i) => {
    const pageObjNum = 3 + i * 3;
    const contentObjNum = 4 + i * 3;
    const fontObjNum = 5 + i * 3;

    objects.push(
      `${pageObjNum} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents ${contentObjNum} 0 R /Resources << /Font << /F1 ${fontObjNum} 0 R >> >> >>\nendobj`
    );

    const headerL1 = normalizeAscii(courseHeader);
    const headerL2 = 'MATERIAL DIDATICO INSTITUCIONAL — PRE-CURSO CAMPUS IA (10H POR COMPONENTE)';
    const headerL3 = 'Referencia Documental: Matriz Curricular CETAM | Uso Educacional Preparatorio';
    const fullText = normalizeAscii(
      `[${title.toUpperCase()} - PAGINA ${i + 1}]\n${headerL1}\n${headerL2}\n${headerL3}\n\n${page.header}\n\n${page.text}`
    );

    const lines = fullText.split('\n').filter((l) => l.trim().length > 0);
    let streamText = 'BT\n/F1 11 Tf\n45 740 Td\n15 TL\n';

    lines.forEach((line) => {
      const words = line.split(' ');
      let currentLine = '';
      words.forEach((w) => {
        if (!currentLine) {
          currentLine = w;
        } else if ((currentLine + ' ' + w).length <= 75) {
          currentLine += ' ' + w;
        } else {
          const escaped = currentLine.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
          streamText += `(${escaped}) '\n`;
          currentLine = w;
        }
      });
      if (currentLine) {
        const escaped = currentLine.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
        streamText += `(${escaped}) '\n`;
      }
    });
    streamText += 'ET';

    const streamLen = Buffer.byteLength(streamText, 'utf8');
    objects.push(`${contentObjNum} 0 obj\n<< /Length ${streamLen} >>\nstream\n${streamText}\nendstream\nendobj`);
    objects.push(`${fontObjNum} 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>\nendobj`);
  });

  let body = '%PDF-1.4\n';
  const offsets: number[] = [0];

  objects.forEach((obj) => {
    offsets.push(Buffer.byteLength(body, 'utf8'));
    body += obj + '\n';
  });

  const xrefOffset = Buffer.byteLength(body, 'utf8');
  let xref = `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i <= objects.length; i++) {
    const offsetStr = String(offsets[i]).padStart(10, '0');
    xref += `${offsetStr} 0000 n \n`;
  }

  const trailer = `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;
  return Buffer.from(body + xref + trailer, 'utf8');
}

export function seedAllTourismMaterials() {
  const totalPreCourseHours = TOURISM_DISCIPLINES.length * 10;
  console.log(
    `🧭 Gerando materiais didáticos oficiais para ${TOURISM_COURSE.shortTitle} (${TOURISM_DISCIPLINES.length} componentes x 10h = ${totalPreCourseHours}h)...`
  );

  TOURISM_DISCIPLINES.forEach((disc) => {
    const relDir = disc.localMaterialPath.replace(/^\/+/, '');
    const fullDirPath = path.join(publicRoot, relDir);
    if (!fs.existsSync(fullDirPath)) {
      fs.mkdirSync(fullDirPath, { recursive: true });
    }

    const discNum = String(disc.order).padStart(2, '0');

    const pages = [
      {
        header: `Secao 1: Contextualizacao e Ementa Tecnica — ${disc.title}`,
        text: `${disc.summary} No Pre-Curso CAMPUS IA, este componente curricular possui carga horaria padronizada de 10 horas (total do pre-curso: ${totalPreCourseHours} horas em 3 modulos), preparando o estudante com fundamentos tecnicos e praticos alinhados a referencia documental da matriz CETAM.`,
      },
      {
        header: 'Secao 2: Competencias Profissionais e Praticas no Turismo Regional',
        text: `Competencias centrais deste componente: ${disc.competencies.join('; ')}. As atividades turisticas devem observar hospitalidade etica, sustentabilidade ambiental e sociocultural, acessibilidade comunicacional (incluindo Libras e idiomas), seguranca operacional, regularidade no CADASTUR e protecao de dados pessoais (LGPD).`,
      },
      {
        header: 'Secao 3: Integracao Modular e Referencia Documental CETAM',
        text: `Na matriz curricular de referencia, ha Saida Intermediaria: Agente de Informacoes Turisticas apos o Modulo I, Saida Intermediaria: Monitor de Turismo apos o Modulo II e formacao tecnica completa apos o Modulo III. Na plataforma CAMPUS IA, este pre-curso mantem sua propria regra academica (10h por componente, nota minima 7.0) e certificacao preparatoria independente de 150h, sem emitir certificacoes oficiais do CETAM.`,
      },
    ];

    const courseBanner = `${TOURISM_COURSE.title} (${totalPreCourseHours} HORAS)`;
    const pdfBuffer = generateValidPDF(`${disc.code}: ${disc.title}`, courseBanner, pages);

    const aulaPdfName = `apostila-aula-${discNum}.pdf`;
    fs.writeFileSync(path.join(fullDirPath, aulaPdfName), pdfBuffer);

    const slidesPages = pages.map((p, idx) => ({
      header: `LAMINA DIDATICA ${idx + 1}: ${p.header.toUpperCase()}`,
      text: `SINTESE TECNICA:\n${p.text}`,
    }));
    const slidesBuffer = generateValidPDF(`SLIDES ${disc.code}: ${disc.title}`, courseBanner, slidesPages);
    const slidesPdfName = `slides-aula-${discNum}.pdf`;
    fs.writeFileSync(path.join(fullDirPath, slidesPdfName), slidesBuffer);

    let txtContent = `# ${disc.code} — ${disc.title.toUpperCase()}\n`;
    txtContent += `# ${TOURISM_COURSE.title} (${totalPreCourseHours} HORAS NO PRÉ-CURSO)\n`;
    txtContent += `# MÓDULO: ${disc.moduleTitle || `Módulo ${disc.moduleId}`} | CARGA HORÁRIA PRÉ-CURSO: ${disc.hours} HORAS\n`;
    txtContent += `# REFERÊNCIA DOCUMENTAL: Matriz Curricular CETAM (Saída Intermediária: Agente de Informações Turísticas após Módulo I; Saída Intermediária: Monitor de Turismo após Módulo II; formação técnica completa após Módulo III apenas como referência documental; carga horária do pré-curso padronizada em 10h por componente).\n\n`;
    pages.forEach((p, idx) => {
      txtContent += `--- Página ${idx + 1}: ${p.header}\n${p.text}\n\n`;
    });

    fs.writeFileSync(path.join(fullDirPath, 'material-estudo.txt'), txtContent, 'utf8');
    fs.writeFileSync(path.join(fullDirPath, `apostila-aula-${discNum}.txt`), txtContent, 'utf8');

    const readmeContent =
      `# ${disc.code} — ${disc.title}\n\n` +
      `${TOURISM_COURSE.title}.\n` +
      `Módulo: ${disc.moduleTitle || `Módulo ${disc.moduleId}`} | Carga Horária Pré-Curso: 10 horas.\n` +
      `Total do Pré-Curso: ${TOURISM_DISCIPLINES.length} componentes × 10h = ${totalPreCourseHours} horas.\n\n` +
      `### Arquivos disponíveis no diretório:\n` +
      `- \`video-aula-${discNum}.mp4\`: Vídeo expositivo da aula (em produção institucional)\n` +
      `- \`${slidesPdfName}\`: Lâminas de apresentação em PDF da aula\n` +
      `- \`${aulaPdfName}\`: Apostila didática em PDF da aula\n` +
      `- \`apostila-aula-${discNum}.txt\`: Versão textual da apostila da aula\n` +
      `- \`material-estudo.txt\`: Texto oficial para estudo e indexação semântica (Tutor IA RAG)\n`;
    fs.writeFileSync(path.join(fullDirPath, 'README.md'), readmeContent, 'utf8');
  });

  console.log(`🎉 Materiais didáticos de Turismo (${TOURISM_DISCIPLINES.length} componentes) gerados com sucesso!`);
}

if (process.argv[1] && process.argv[1].includes('seed-tourism-materials')) {
  seedAllTourismMaterials();
}
