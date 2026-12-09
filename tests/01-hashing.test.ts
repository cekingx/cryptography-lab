import { test, expect } from "bun:test";
import { sha256Hex, keccak256Hex, bitDiff, crackPin } from "../exercises/01-hashing";

test("SHA-256 sesuai test vector", () => {
  expect(sha256Hex("abc")).toBe("ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad");
});

test("Keccak-256 (Ethereum) berbeda dari SHA3-256", () => {
  expect(keccak256Hex("")).toBe("c5d2460186f7233c927e7db2dcc703c0e500b653ca82273b7bfad8045d85a470");
});

test("bitDiff menghitung bit yang berbeda", () => {
  expect(bitDiff(new Uint8Array([0xff]), new Uint8Array([0x00]))).toBe(8);
  expect(bitDiff(new Uint8Array([0b1010, 1]), new Uint8Array([0b0110, 1]))).toBe(2);
});

test("avalanche: ubah 1 huruf, sekitar setengah bit berubah", () => {
  const h = (s: string) => new Bun.CryptoHasher("sha256").update(s).digest() as Uint8Array;
  const diff = bitDiff(h("halo"), h("halp"));
  console.log(`  "halo" vs "halp": ${diff} dari 256 bit berbeda`);
  expect(diff).toBeGreaterThan(80);
  expect(diff).toBeLessThan(176);
});

test("hash cepat = PIN mudah dibongkar", () => {
  const start = performance.now();
  expect(crackPin(sha256Hex("4821"))).toBe("4821");
  console.log(`  PIN terbongkar dalam ${(performance.now() - start).toFixed(1)} ms`);
});
