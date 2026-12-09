import { test, expect } from "bun:test";
import { mlKemExchange, mlDsaSignVerify } from "../exercises/08-post-quantum";

test("ML-KEM-768: kedua pihak mendapat shared secret yang sama", () => {
  const r = mlKemExchange();
  expect(r.aliceShared.length).toBe(32);
  expect(r.aliceShared).toEqual(r.bobShared);
  console.log(`  public key: ${r.publicKeyBytes} B (X25519: 32 B), ciphertext: ${r.cipherTextBytes} B`);
  expect(r.publicKeyBytes).toBe(1184);
  expect(r.cipherTextBytes).toBe(1088);
});

test("ML-DSA-44: signature valid, pesan diubah tidak valid", () => {
  const r = mlDsaSignVerify("halo dunia pasca-kuantum");
  expect(r.valid).toBe(true);
  expect(r.tamperedValid).toBe(false);
  console.log(`  signature: ${r.signatureBytes} B (Ed25519: 64 B)`);
  expect(r.signatureBytes).toBe(2420);
});
