// Labkeeper-team/LabkeeperEditor#317: стили расширения LaTeX в _bundle ссылаются на шрифты
// KaTeX рядом с собой (./KaTeX_Main-Regular-ARRPAO67.woff2), а Diplodoc CLI их в сборку
// не кладёт. Браузер получал 404 и рисовал формулы запасным шрифтом. Шрифты берём из katex
// и кладём под теми именами, которые ждут стили.
import { copyFileSync, existsSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';

const bundle = join(process.cwd(), '_site', '_bundle');
const css = join(bundle, 'latex-extension.css');
if (!existsSync(css)) {
    console.error(`Нет ${css}: сначала соберите вики`);
    process.exit(1);
}

const require = createRequire(import.meta.url);
const fonts = join(dirname(require.resolve('katex')), 'fonts');

const wanted = new Map();
for (const [, name, hash, ext] of readFileSync(css, 'utf8').matchAll(
    /url\(["']?\.\/(KaTeX_[A-Za-z0-9_-]+?)-([A-Za-z0-9]+)\.(woff2|woff|ttf)["']?\)/g
)) {
    wanted.set(`${name}-${hash}.${ext}`, `${name}.${ext}`);
}
if (wanted.size === 0) {
    console.error('В latex-extension.css нет ссылок на шрифты KaTeX: проверьте версию CLI');
    process.exit(1);
}

const missing = [];
for (const [target, source] of wanted) {
    const from = join(fonts, source);
    if (!existsSync(from)) {
        missing.push(source);
        continue;
    }
    copyFileSync(from, join(bundle, target));
}
if (missing.length) {
    console.error(`В katex нет шрифтов: ${missing.join(', ')}`);
    process.exit(1);
}
console.log(`Шрифты KaTeX: ${wanted.size} файлов в _site/_bundle`);
