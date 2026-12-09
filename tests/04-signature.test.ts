import { test, expect } from "bun:test";
import { generateEd25519, signEd25519, verifyEd25519, ethAddress, signEthHash, recoverEthAddress } from "../exercises/04-signature";
import { keccak_256 } from "@noble/hashes/sha3.js";
import { utf8ToBytes } from "../exercises/_utils";

test("Ed25519: signature 64 byte dan valid", async () => {
  const keys = await generateEd25519();
  const sig = await signEd25519(keys.privateKey, "transfer 10 ke Budi");
  expect(sig.length).toBe(64);
  expect(await verifyEd25519(keys.publicKey, "transfer 10 ke Budi", sig)).toBe(true);
});

test("Ed25519: pesan diubah, signature tidak valid", async () => {
  const keys = await generateEd25519();
  const sig = await signEd25519(keys.privateKey, "transfer 10 ke Budi");
  expect(await verifyEd25519(keys.publicKey, "transfer 99 ke Budi", sig)).toBe(false);
});

test("Ed25519: public key orang lain, signature tidak valid", async () => {
  const alice = await generateEd25519();
  const eve = await generateEd25519();
  const sig = await signEd25519(alice.privateKey, "halo");
  expect(await verifyEd25519(eve.publicKey, "halo", sig)).toBe(false);
});

const PRIV_1 = "0000000000000000000000000000000000000000000000000000000000000001";

test("secp256k1: address Ethereum dari private key", () => {
  expect(ethAddress(PRIV_1)).toBe("0x7e5f4552091a69125d5dfcb7b8c2659029395bdf");
});

test("secp256k1: ecrecover mengembalikan address penanda tangan", () => {
  const hash = keccak_256(utf8ToBytes("izinkan mint"));
  const sig = signEthHash(hash, PRIV_1);
  expect(sig.length).toBe(65);
  expect(recoverEthAddress(hash, sig)).toBe(ethAddress(PRIV_1));
});

test("secp256k1: hash lain me-recover address lain (bukan error!)", () => {
  const sig = signEthHash(keccak_256(utf8ToBytes("izinkan mint")), PRIV_1);
  const other = recoverEthAddress(keccak_256(utf8ToBytes("izinkan mint 1000x")), sig);
  expect(other).not.toBe(ethAddress(PRIV_1));
});
