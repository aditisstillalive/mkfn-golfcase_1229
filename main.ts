import * as g from 'node:fs';
for (const m of g.readdirSync('/input')){
  g.writeFileSync('/output/'+m.slice(0,-3)+'.out',g.readFileSync('/input/'+m).map(v=>v^32*((v&~32)-65>>>0<26)));}
