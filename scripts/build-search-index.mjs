import fs from 'node:fs';
import path from 'node:path';
import * as pagefind from 'pagefind';

const WORKSPACE_ROOT = path.resolve(process.cwd(), '..');
const OUT_DIR = path.resolve(process.cwd(), 'docs', 'pagefind');

const COURSES = [
  { id: 'stanford-cs149-cn',              name: 'Stanford CS149',                 dual: true  },
  { id: 'cmu-15418-2026-cn',              name: 'CMU 15-418 / 15-618',            dual: true  },
  { id: 'gpu-triton-puzzles-interactive', name: 'GPU & Triton Puzzles',           dual: false },
  { id: 'cuda-programming-guide-cn',      name: 'NVIDIA CUDA Programming Guide',  dual: true  },
  { id: 'triton-tutorials-cn',            name: 'Triton & Gluon Tutorials',       dual: true  },
  { id: 'sgemm-cuda-cn',                  name: 'siboehm / SGEMM_CUDA',           dual: true  },
  { id: 'gpu-mode-lectures-cn',           name: 'GPU MODE Lectures',              dual: true  },
  { id: 'mlc-modern-gpu-cn',              name: 'MLC 2026: Modern GPU',           dual: true  },
  { id: 'cmu-dlsys-2026-cn',              name: 'CMU 10-414 / 714 DLSys',         dual: true  },
  { id: 'mlc-book-cn',                    name: 'MLC Classic',                    dual: true  },
  { id: 'mit-65940-2026-cn',              name: 'MIT 6.5940',                     dual: true  },
  { id: 'harvard-mlsysbook-cn',           name: 'Harvard CS249r / MLSysBook',     dual: true  },
  { id: 'scaling-book-cn',                name: 'How To Scale Your Model',        dual: true  },
  { id: 'ultrascale-playbook-cn',         name: 'The Ultra-Scale Playbook',       dual: true  },
  { id: 'smol-training-playbook-cn',      name: 'The Smol Training Playbook',     dual: true  },
  { id: 'stanford-cs336-2026-cn',         name: 'Stanford CS336',                 dual: true  },
  { id: 'cmu-11868-2026-cn',              name: 'CMU 11-868 LLM Systems',         dual: true  },
  { id: 'nano-vllm-interactive',          name: 'Nano-vLLM → vLLM V1',            dual: false },
  { id: 'zero-to-sglang-interactive',     name: 'SGLang 源码精学',                dual: false },
  { id: 'stanford-cs349d-interactive',    name: 'Stanford CS349D',                dual: true  },
];

function walkHtml(dir, baseDir = dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'assets' || entry.name === 'embeds' || entry.name === 'pagefind') continue;
      walkHtml(full, baseDir, out);
    } else if (entry.name === 'index.html') {
      out.push(path.relative(baseDir, full));
    }
  }
  return out;
}

function stripTags(s) {
  return String(s || '')
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function escapeAttr(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function extractPageParts(html) {
  const artMatch = html.match(/<article\s+class="prose"[^>]*>([\s\S]*?)<\/article>/i);
  if (!artMatch) return null;
  const h1Match = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  const subMatch = html.match(/<p\s+class="chapter-subtitle"[^>]*>([\s\S]*?)<\/p>/i);
  const title = h1Match ? stripTags(h1Match[1]) : '';
  const subtitle = subMatch ? stripTags(subMatch[1]) : '';
  // Strip noisy non-text elements while preserving headings with id="..." for sub-result anchor jumps
  let body = artMatch[1]
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<svg[\s\S]*?<\/svg>/gi, '')
    .replace(/<iframe[\s\S]*?<\/iframe>/gi, '')
    .replace(/<div[^>]*data-widget="[^"]*"[^>]*>[\s\S]*?<\/div>/gi, '');
  return { title, subtitle, body };
}

async function main() {
  const { index, errors: initErrs } = await pagefind.createIndex({
    forceLanguage: 'zh',
  });
  if (initErrs.length) {
    console.error('Pagefind init errors:', initErrs);
    process.exit(1);
  }

  let indexed = 0;
  let skipped = 0;

  for (const course of COURSES) {
    const docsDir = path.join(WORKSPACE_ROOT, course.id, 'docs');
    if (!fs.existsSync(docsDir)) {
      console.warn(`Missing docs dir for ${course.id}`);
      continue;
    }
    const relFiles = walkHtml(docsDir).sort();
    let cCount = 0;
    for (const rel of relFiles) {
      const fullPath = path.join(docsDir, rel);
      const raw = fs.readFileSync(fullPath, 'utf8');
      const parts = extractPageParts(raw);
      if (!parts || !parts.title) {
        skipped++;
        continue;
      }
      const normRel = rel.split(path.sep).join('/');
      const urlPath = normRel === 'index.html' ? '' : normRel.slice(0, -'index.html'.length);
      const isGuide = !course.dual || normRel === 'guide/index.html' || normRel.startsWith('guide/');
      const edition = isGuide ? '精学版' : '译文版';
      const url = `/${course.id}/${urlPath}`;

      const cleanHtml = `<!DOCTYPE html>
<html lang="zh-CN">
<head><meta charset="UTF-8"><title>${escapeAttr(parts.title)}</title></head>
<body>
  <main data-pagefind-body>
    <meta data-pagefind-meta="course[content]" content="${escapeAttr(course.name)}" />
    <meta data-pagefind-meta="edition[content]" content="${escapeAttr(edition)}" />
    <meta data-pagefind-meta="repo[content]" content="${escapeAttr(course.id)}" />
    <meta data-pagefind-filter="课程[content]" content="${escapeAttr(course.name)}" />
    <meta data-pagefind-filter="版本[content]" content="${escapeAttr(edition)}" />
    <h1 data-pagefind-meta="title">${escapeAttr(parts.title)}</h1>
    ${parts.subtitle ? `<p>${escapeAttr(parts.subtitle)}</p>` : ''}
    ${parts.body}
  </main>
</body>
</html>`;

      const res = await index.addHTMLFile({ url, content: cleanHtml });
      if (res.errors && res.errors.length) {
        console.error(`Error indexing ${url}:`, res.errors);
      } else {
        indexed++;
        cCount++;
      }
    }
    console.log(`  ${course.id.padEnd(32)} -> ${String(cCount).padStart(3)} pages`);
  }

  fs.rmSync(OUT_DIR, { recursive: true, force: true });
  const writeRes = await index.writeFiles({ outputPath: OUT_DIR });
  if (writeRes.errors && writeRes.errors.length) {
    console.error('Write errors:', writeRes.errors);
    process.exit(1);
  }
  await pagefind.close();

  // Compute total output size
  let totalBytes = 0;
  let fileCount = 0;
  function sumDir(d) {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) sumDir(p);
      else { totalBytes += fs.statSync(p).size; fileCount++; }
    }
  }
  sumDir(OUT_DIR);

  console.log(`\nIndexed ${indexed} pages (skipped ${skipped}) across ${COURSES.length} courses.`);
  console.log(`Pagefind output: ${OUT_DIR} (${fileCount} files, ${(totalBytes / 1024 / 1024).toFixed(2)} MB)`);
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
