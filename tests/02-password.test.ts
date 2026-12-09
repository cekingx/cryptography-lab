import { test, expect } from "bun:test";
import { hashPassword, verifyPassword, pbkdf2Sha256Hex } from "../exercises/02-password";

test("Argon2id: format string memuat algoritma, parameter, dan salt", async () => {
  const h = await hashPassword("rahasia");
  console.log(`  ${h}`);
  expect(h.startsWith("$argon2id$")).toBe(true);
});

test("salt: password sama, hash berbeda", async () => {
  expect(await hashPassword("rahasia")).not.toBe(await hashPassword("rahasia"));
});

test("verify menerima password benar, menolak yang salah", async () => {
  const h = await hashPassword("rahasia");
  expect(await verifyPassword("rahasia", h)).toBe(true);
  expect(await verifyPassword("Rahasia", h)).toBe(false);
});

test("PBKDF2-HMAC-SHA256 sesuai test vector", async () => {
  expect(await pbkdf2Sha256Hex("password", "salt", 1, 32))
    .toBe("120fb6cffcf8b32c43e7225256c4f837a86548c92ccc35480805987cb70be17b");
  expect(await pbkdf2Sha256Hex("password", "salt", 4096, 32))
    .toBe("c5e478d59288c841aa530db6845c4c8d962893a001ce4e11a4963873aa98134a");
});

test("Argon2id jauh lebih lambat dari SHA-256 (sengaja)", async () => {
  let t = performance.now();
  for (let i = 0; i < 1000; i++) new Bun.CryptoHasher("sha256").update("rahasia" + i).digest();
  const sha = (performance.now() - t) / 1000;
  t = performance.now();
  await hashPassword("rahasia");
  const argon = performance.now() - t;
  console.log(`  SHA-256: ${(sha * 1000).toFixed(1)} µs/hash, Argon2id: ${argon.toFixed(1)} ms/hash (≈${Math.round(argon / sha)}× lebih lambat)`);
  expect(argon).toBeGreaterThan(sha * 100);
});
