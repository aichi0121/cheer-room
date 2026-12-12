const fs=require('node:fs');const path=require('node:path');const root=path.resolve(__dirname,'..'),out=path.join(root,'docs');const files=['index.html','style.css','modes.css','experience.css','seed-data.js','app.js','practice.js','manager.js','modes.js','sync.js','offline.js','catalog.js','playlists.js','importer.js','batch.js','ui.js','experience.js','sw.js','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];fs.mkdirSync(out,{recursive:true});for(const file of files)fs.copyFileSync(path.join(root,file),path.join(out,file));fs.writeFileSync(path.join(out,'.nojekyll'),'');console.log(`Prepared ${files.length} static files in docs/`);
// Keep the offline shell and the deployed song catalogue on the same revision.
const revision = require('node:crypto').createHash('sha256')
  .update(fs.readFileSync(path.join(root, 'seed-data.js'))).digest('hex').slice(0, 12);
for (const file of ['index.html', 'sw.js']) {
  const source = fs.readFileSync(path.join(root, file), 'utf8');
  const output = source.replace('seed-data.js', 'seed-data.js?v=' + revision)
    .replace('cheer-shell-v42', 'cheer-shell-v42-' + revision);
  fs.writeFileSync(path.join(out, file), output);
}
