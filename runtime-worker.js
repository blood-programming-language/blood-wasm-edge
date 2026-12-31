const {parentPort,workerData}=require('node:worker_threads');
require('./wasi.js')(workerData).then(value=>parentPort.postMessage(value)).catch(e=>parentPort.postMessage({error:String(e.message||e)}));
