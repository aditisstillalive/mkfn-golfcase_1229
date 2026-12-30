f=require('fs')
f.writeFileSync('/output/'+f.readdirSync('/input')[0].slice(0,-3)+'.out',f.readFileSync('/input/'+f.readdirSync('/input')[0]).map(c=>c^32*((c|32)-97>>>0<26)))
