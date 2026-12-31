const assert=require('node:assert/strict');
const {test}=require('node:test');
const {execFileSync}=require('node:child_process');
const path=require('node:path');
test('real Wasm hello module',()=>assert.equal(execFileSync(process.execPath,[path.join(__dirname,'run.js'),path.join(__dirname,'example','hello.wasm')],{encoding:'utf8'}),'Hello from Blood Wasm\n'));
