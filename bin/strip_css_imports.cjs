const fs = require('fs');
const path = require('path');

// The declarations keep the side-effect imports of the CSS files (e.g. `import './css/theme.css'`),
// which cannot be resolved in the published package. Webpack has bundled the CSS already.
for (const file of fs.readdirSync('lib', { recursive: true })) {
    if (!file.endsWith('.d.ts')) continue;
    const name = path.join('lib', file);
    const content = fs.readFileSync(name, 'utf8');
    fs.writeFileSync(name, content.replace(/^import ["'][^"']+\.css["'];\r?\n/gm, ''));
}
