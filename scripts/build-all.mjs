import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const appsDir = path.join(rootDir, 'apps');
const distDir = path.join(rootDir, 'dist');

const args = new Set(process.argv.slice(2));
const appsOnly = args.has('--apps-only');
const resume = args.has('--resume');

const childEnv = {
  ...process.env,
  NODE_ENV: 'development',
};
delete childEnv.npm_config_production;

function run(command, cwd) {
  console.log(`\n▶ [${path.basename(cwd)}] ${command}`);
  execSync(command, {
    cwd,
    stdio: 'inherit',
    env: childEnv,
  });
}

const BACK_TO_HUB_SNIPPET = `
<!-- Vibe Coding Hub Return Button -->
<style>
  #vibe-hub-back-pill {
    position: fixed;
    right: 20px;
    bottom: 20px;
    z-index: 2147483647;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 10px 16px;
    border-radius: 9999px;
    background: #191f28;
    color: #ffffff;
    font-family: -apple-system, BlinkMacSystemFont, "Pretendard", "Segoe UI", sans-serif;
    font-size: 13px;
    font-weight: 700;
    line-height: 1;
    text-decoration: none;
    box-shadow: 0 10px 25px rgba(25, 31, 40, 0.24), 0 0 0 1px rgba(255, 255, 255, 0.12);
    transition: transform 0.18s ease, background-color 0.18s ease, box-shadow 0.18s ease;
  }
  #vibe-hub-back-pill:hover {
    background: #3182f6;
    transform: translateY(-2px);
    box-shadow: 0 14px 28px rgba(49, 130, 246, 0.35);
  }
  #vibe-hub-back-pill svg {
    width: 15px;
    height: 15px;
    flex-shrink: 0;
  }
</style>
<script>
  (function () {
    try {
      if (window.self !== window.top) return;
      if (document.getElementById('vibe-hub-back-pill')) return;
      var link = document.createElement('a');
      link.id = 'vibe-hub-back-pill';
      link.href = '/';
      link.setAttribute('aria-label', 'Frontpage 마스터 포털로 돌아가기');
      link.innerHTML =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>' +
        '<span>Frontpage로 돌아가기</span>';
      document.body.appendChild(link);
    } catch (e) {}
  })();
</script>
`;

function injectBackToHubButton(builtIndexPath) {
  let html = fs.readFileSync(builtIndexPath, 'utf8');
  if (html.includes('id="vibe-hub-back-pill"') || html.includes("id = 'vibe-hub-back-pill'")) {
    return;
  }
  if (html.includes('</body>')) {
    html = html.replace('</body>', `${BACK_TO_HUB_SNIPPET}\n</body>`);
  } else {
    html += BACK_TO_HUB_SNIPPET;
  }
  fs.writeFileSync(builtIndexPath, html, 'utf8');
}

function buildHub() {
  console.log('=== 1. Building Master Hub (Frontpage) ===');
  run('npx tsc && npx vite build', rootDir);
}

function buildSubApps() {
  if (!fs.existsSync(appsDir)) {
    console.warn('No apps/ directory found. Skipping sub-apps build.');
    return;
  }

  const slugs = fs
    .readdirSync(appsDir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();

  console.log(`\n=== 2. Building ${slugs.length} Sub-Apps into dist/apps/ ===`);

  const distAppsDir = path.join(distDir, 'apps');
  fs.mkdirSync(distAppsDir, { recursive: true });

  for (let i = 0; i < slugs.length; i += 1) {
    const slug = slugs[i];
    const appPath = path.join(appsDir, slug);
    const pkgPath = path.join(appPath, 'package.json');

    if (!fs.existsSync(pkgPath)) {
      console.warn(`Skipping ${slug}: package.json not found.`);
      continue;
    }

    const outDir = path.join(distAppsDir, slug);
    const baseHref = `/apps/${slug}/`;
    const builtIndex = path.join(outDir, 'index.html');

    if (
      resume &&
      fs.existsSync(builtIndex) &&
      fs.readFileSync(builtIndex, 'utf8').includes('vibe-hub-back-pill')
    ) {
      console.log(`⏭ Skipping ${slug} (already built and injected).`);
      continue;
    }

    console.log(`\n--- (${i + 1}/${slugs.length}) ${slug} ---`);

    const nodeModulesPath = path.join(appPath, 'node_modules');
    if (!fs.existsSync(nodeModulesPath)) {
      run('npm install --include=dev --no-audit --no-fund', appPath);
    }

    run(
      `npx vite build --base=${baseHref} --outDir "${outDir}" --emptyOutDir`,
      appPath
    );

    if (!fs.existsSync(builtIndex)) {
      throw new Error(`Build verification failed: ${builtIndex} does not exist.`);
    }

    const htmlContent = fs.readFileSync(builtIndex, 'utf8');
    if (!htmlContent.includes(baseHref)) {
      throw new Error(
        `Base path verification failed for ${slug}: expected ${baseHref} in built index.html`
      );
    }

    injectBackToHubButton(builtIndex);
  }

  console.log(`\n✅ Successfully built all ${slugs.length} sub-apps into dist/apps/`);
}

if (!appsOnly) {
  buildHub();
}
buildSubApps();
