import { execFileSync } from 'node:child_process';
import { readFile, readdir } from 'node:fs/promises';
import { resolve } from 'node:path';
const patterns = [
  /\b(?:ghp|gho|ghs|github_pat)_[A-Za-z0-9_]{20,}/,
  /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/,
  /[A-Za-z]:[\\/]Users[\\/][^\s"'<>]+/i,
  /[A-Za-z0-9._%+-]+@(?:gmail|seznam|outlook)\.[a-z]+/i,
];
const tracked = execFileSync('git',['ls-files','-z'],{encoding:'utf8'}).split('\0').filter(Boolean);
async function files(dir) {
  return (await Promise.all((await readdir(dir,{withFileTypes:true})).map(x=>x.isDirectory()?files(resolve(dir,x.name)):resolve(dir,x.name)))).flat();
}
const candidates = [...tracked,...await files('dist')].filter(x=>!/[/\\]fonts[/\\]/.test(x) && /\.(?:html|css|js|mjs|ts|json|md|txt|svg|py)$/.test(x));
let checked=0;
for (const path of candidates) {
  const text=await readFile(path,'utf8');
  if(patterns.some(pattern=>pattern.test(text))) throw new Error(`Potential private data or credential detected in ${path}; inspect locally without printing its value.`);
  checked++;
}
console.log(`Checked ${checked} tracked/build text files: no access token patterns, private keys, personal user paths or personal mailbox patterns found.`);
