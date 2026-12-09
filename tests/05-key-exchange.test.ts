import { test, expect } from "bun:test";
import { generateX25519, sharedSecret, deriveAesKey } from "../exercises/05-key-exchange";

test("X25519: Alice dan Bob mendapat shared secret yang sama", async () => {
  const alice = await generateX25519();
  const bob = await generateX25519();
  const a = await sharedSecret(alice.privateKey, bob.publicKey);
  const b = await sharedSecret(bob.privateKey, alice.publicKey);
  expect(a.length).toBe(32);
  expect(a).toEqual(b);
});

test("X25519: pihak ketiga mendapat secret berbeda", async () => {
  const alice = await generateX25519();
  const bob = await generateX25519();
  const eve = await generateX25519();
  expect(await sharedSecret(eve.privateKey, bob.publicKey))
    .not.toEqual(await sharedSecret(alice.privateKey, bob.publicKey));
});

test("HKDF: shared secret diolah menjadi kunci AES-GCM 256-bit", async () => {
  const key = await deriveAesKey(new Uint8Array(32).fill(7), "latihan v1");
  expect(key.algorithm.name).toBe("AES-GCM");
  expect((key.algorithm as AesKeyAlgorithm).length).toBe(256);
  expect(key.usages.sort()).toEqual(["decrypt", "encrypt"]);
});
