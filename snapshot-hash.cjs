// Older receipts mix Windows CRLF and repository LF hashes. Only line endings
// may differ; the current update additionally checks all prior raw Git blobs.
const fs=require('fs'),crypto=require('crypto'),assert=require('assert');
module.exports=(file,expected)=>{
 const raw=fs.readFileSync(file),lf=raw.toString('utf8').replace(/\r\n/g,'\n');
 const candidates=[raw,Buffer.from(lf),Buffer.from(lf.replace(/\n/g,'\r\n'))];
 assert(candidates.some(b=>crypto.createHash('sha256').update(b).digest('hex').toUpperCase()===expected),'Historical snapshot content changed: '+file);
};
