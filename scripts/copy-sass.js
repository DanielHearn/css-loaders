// Copies the Dart Sass browser bundle and the immutable build it needs into public/sass.
// The app loads them at runtime (see src/helpers/compile.ts) rather than bundling them,
// because webpack can't analyse the bundle's require() calls and warns about them.
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const outDir = path.join(root, 'public', 'sass');

const sassDir = path.dirname(require.resolve('sass', { paths: [root] }));
const immutableFile = require.resolve('immutable/dist/immutable.js', { paths: [sassDir] });

fs.mkdirSync(outDir, { recursive: true });
fs.copyFileSync(path.join(sassDir, 'sass.dart.js'), path.join(outDir, 'sass.dart.js'));
fs.copyFileSync(immutableFile, path.join(outDir, 'immutable.js'));
console.log(`Copied Sass and immutable into ${path.relative(root, outDir)}`);
