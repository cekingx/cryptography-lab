import { test, expect } from "bun:test";
import { serverHandshake, clientFinish } from "../exercises/07-mini-tls";
import { generateEd25519 } from "../exercises/04-signature";
import { generateX25519 } from "../exercises/05-key-exchange";
import { encrypt, decrypt } from "../exercises/06-encryption";

const exportPub = async (k: CryptoKey) => new Uint8Array(await crypto.subtle.exportKey("raw", k));

test("handshake sukses: client dan server bisa bertukar pesan terenkripsi", async () => {
  const serverIdentity = await generateEd25519();
  const clientEph = await generateX25519();

  const { hello, key: serverKey } = await serverHandshake(serverIdentity.privateKey, await exportPub(clientEph.publicKey));
  const clientKey = await clientFinish(serverIdentity.publicKey, clientEph, hello);

  expect(await decrypt(serverKey, await encrypt(clientKey, "GET /saldo"))).toBe("GET /saldo");
  expect(await decrypt(clientKey, await encrypt(serverKey, "200 OK"))).toBe("200 OK");
});

test("MITM: penyerang menukar public key server, client menolak", async () => {
  const serverIdentity = await generateEd25519();
  const clientEph = await generateX25519();
  const attacker = await generateX25519();

  const { hello } = await serverHandshake(serverIdentity.privateKey, await exportPub(clientEph.publicKey));
  const tampered = { ...hello, ephemeralPub: await exportPub(attacker.publicKey) };

  expect(clientFinish(serverIdentity.publicKey, clientEph, tampered)).rejects.toThrow();
});

test("server palsu dengan identitas lain, client menolak", async () => {
  const realIdentity = await generateEd25519();
  const fakeIdentity = await generateEd25519();
  const clientEph = await generateX25519();

  const { hello } = await serverHandshake(fakeIdentity.privateKey, await exportPub(clientEph.publicKey));
  expect(clientFinish(realIdentity.publicKey, clientEph, hello)).rejects.toThrow();
});
