import { argon2id } from 'hash-wasm';

export async function deriveKey(password: string, email: string): Promise<Uint8Array<ArrayBuffer>> {
  const salt = new TextEncoder().encode(email);
  const key: Uint8Array<ArrayBufferLike> = await argon2id({
    password,
    salt,
    parallelism: 1,       // Browsers run WASM single-threaded unless using SharedArrayBuffer
    iterations: 3,        // Time cost (passes)
    memorySize: 65536,    // 64 MiB (in KiB) - lower to 19456 (19 MiB) if targeting low-RAM mobile devices
    hashLength: 32,       // 32 bytes = 256-bit key
    outputType: 'binary', // Returns a raw Uint8Array instead of an encoded string
  });
  return key as Uint8Array<ArrayBuffer>;
}