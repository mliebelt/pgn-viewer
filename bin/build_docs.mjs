// Brings the documentation site (docs/) up to date with the current build. Run `npm run docs` (builds first).
//  1. copies the bundle from lib/ to docs/lib/
//  2. copies the configuration builder from examples/ to docs/config/ (only the path to the bundle differs)
//  3. writes the current version into the headers of index.html, docu.html and examples.html
//  4. regenerates the example pages docs/examples/*.html from docs/js/examples.mjs
import fs from 'fs'

for (const file of ['dist.js', 'dist.js.gz', 'dist.js.map', 'dist.js.map.gz']) {
    if (fs.existsSync('lib/' + file)) {
        fs.copyFileSync('lib/' + file, 'docs/lib/' + file);
    }
}

const config = fs.readFileSync('examples/configuration/config.html', 'utf8');
const docsConfig = config.replace('    <script src="/lib/dist.js"', '    <script src="../lib/dist.js"');
if (docsConfig === config) {
    throw new Error('examples/configuration/config.html: script tag for /lib/dist.js not found');
}
fs.writeFileSync('docs/config/config.html', docsConfig);

// The version in the page headers: the same as PGNV.version (both come from package.json), but index.html and
// docu.html do not load the bundle, so it is written in here.
const { version } = JSON.parse(fs.readFileSync('package.json', 'utf8'));
for (const page of ['docs/index.html', 'docs/docu.html', 'docs/examples.html']) {
    const html = fs.readFileSync(page, 'utf8');
    if (!/<h5>Version [^<]*<\/h5>/.test(html)) {
        throw new Error(page + ': header <h5>Version ...</h5> not found');
    }
    fs.writeFileSync(page, html.replace(/<h5>Version [^<]*<\/h5>/, '<h5>Version ' + version + '</h5>'));
}

await import('./gen_examples.mjs');
