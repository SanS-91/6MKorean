// Run all offline QA gates in a real Node.js process, fail fast.
import {spawnSync} from 'node:child_process';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
for(const args of [['scripts/qa-content.mjs'],['scripts/qa-handbook.mjs'],['scripts/build-index.mjs','--check'],['scripts/qa-learning.mjs'],['scripts/qa-audio.mjs'],['scripts/qa-ui.mjs']]){
 console.log('\n=== '+args.join(' ')+' ===');
 const r=spawnSync(process.execPath,args,{cwd:root,stdio:'inherit'});
 if(r.error||r.status!==0){console.error(r.error||'QA failed: '+args[0]);process.exit(1);}
}
console.log('\nAll offline QA gates passed. Real device/audio and editorial validation remain separate.');
