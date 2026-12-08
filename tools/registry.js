// IconsRoom v2 — builds the shadcn registry in r/ so every icon installs with one command:
//   npx shadcn@latest add https://motion.iconsroom.com/r/<name>.json
// Run after adding or changing icons:  node tools/registry.js
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), out = path.join(root, 'r'), BASE = 'https://motion.iconsroom.com/r';
global.window = {};
eval(fs.readFileSync(path.join(root, 'icons.js'), 'utf8'));
for (const p of fs.readdirSync(path.join(root, 'packs')).filter((f) => f.endsWith('.js')).sort())
  (0, eval)('var KI = window.KI;' + fs.readFileSync(path.join(root, 'packs', p), 'utf8'));
const K = window.KI;
fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out);
const items = [];
for (const ic of K.ICONS) {
  const nm = K.pascal(ic.n) + 'Icon', file = `components/iconsroom/${ic.n}-icon.tsx`;
  const item = {
    $schema: 'https://ui.shadcn.com/schema/registry-item.json',
    name: ic.n, type: 'registry:ui', title: nm,
    description: `${ic.n}: an animated 3D icon from IconsRoom v2. It plays on hover; add the class "ki-on" to play it from code.`,
    categories: [ic.cat.toLowerCase()],
    files: [{ path: file, type: 'registry:ui', target: file, content: K.code(ic, 'react', { size: 32 }) + '\n' }],
  };
  fs.writeFileSync(path.join(out, ic.n + '.json'), JSON.stringify(item, null, 2) + '\n');
  items.push({ name: ic.n, type: 'registry:ui', title: nm, categories: item.categories, files: [{ path: file, type: 'registry:ui', target: file }] });
}
fs.writeFileSync(path.join(out, 'registry.json'), JSON.stringify({ $schema: 'https://ui.shadcn.com/schema/registry.json', name: 'iconsroom', homepage: 'https://motion.iconsroom.com', items }, null, 2) + '\n');
console.log(`wrote ${items.length} items to r/ (${BASE}/<name>.json)`);
