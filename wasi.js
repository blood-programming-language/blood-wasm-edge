// Minimal WASI Preview 1 adapter; no filesystem, environment or network imports.
async function runWasm(bytes) {
  let output = '', memory, outputBytes = 0;
  const decoder = new TextDecoder();
  const exitMarker = Symbol('exit');
  const maxOutput = 100000;
  const wasi = {
    fd_write(fd, iovs, count, written) {
      if (fd !== 1 && fd !== 2) return 8; // WASI EBADF
      if (count > 4096) throw new Error('Too many output vectors.');
      const view = new DataView(memory.buffer);
      let total = 0;
      for (let i = 0; i < count; i++) {
        const slot = iovs + 8 * i;
        const ptr = view.getUint32(slot, true), len = view.getUint32(slot + 4, true);
        outputBytes += len;
        if (outputBytes > maxOutput) throw new Error('Output limit exceeded.');
        output += decoder.decode(new Uint8Array(memory.buffer, ptr, len), {stream:true});
        total += len;
      }
      view.setUint32(written, total, true);
      return 0;
    },
    proc_exit(code) { throw {marker:exitMarker, code}; }
  };
  // Explicitly reject unsupported imports and large initial memory after instantiation.
  const mod = await WebAssembly.compile(bytes);
  for (const item of WebAssembly.Module.imports(mod)) {
    if (item.module !== 'wasi_snapshot_preview1' || item.kind !== 'function' || !Object.hasOwn(wasi, item.name)) {
      throw new Error('Unsupported import: ' + item.module + '.' + item.name);
    }
  }
  const instance = await WebAssembly.instantiate(mod, {wasi_snapshot_preview1:wasi});
  memory = instance.exports.memory;
  if (!(memory instanceof WebAssembly.Memory) || memory.buffer.byteLength > 128*1024*1024 ||
      typeof instance.exports._start !== 'function') throw new Error('Unsupported module exports.');
  let exit = 0;
  try { instance.exports._start(); }
  catch(e) {
    if (e && e.marker === exitMarker) exit = e.code;
    else throw e;
  }
  output += decoder.decode();
  return {output, exit};
}
if (typeof module !== 'undefined') module.exports = runWasm;
