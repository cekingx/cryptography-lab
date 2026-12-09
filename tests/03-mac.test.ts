import { test, expect } from "bun:test";
import { hmacSha256Hex, verifyWebhook } from "../exercises/03-mac";

test("HMAC-SHA256 sesuai RFC 4231 test case 2", async () => {
  expect(await hmacSha256Hex("Jefe", "what do ya want for nothing?"))
    .toBe("5bdcc146bf60754e6a042426089575c75a003f089d2739839dec58b964ec3843");
});

test("webhook: signature benar diterima", async () => {
  const body = '{"event":"paid","amount":100}';
  const sig = await hmacSha256Hex("whsec_123", body);
  expect(await verifyWebhook("whsec_123", body, sig)).toBe(true);
});

test("webhook: body diubah ditolak", async () => {
  const sig = await hmacSha256Hex("whsec_123", '{"amount":100}');
  expect(await verifyWebhook("whsec_123", '{"amount":999}', sig)).toBe(false);
});

test("webhook: secret salah ditolak", async () => {
  const sig = await hmacSha256Hex("secret_penyerang", "halo");
  expect(await verifyWebhook("whsec_123", "halo", sig)).toBe(false);
});

test("webhook: signature dengan panjang salah ditolak tanpa error", async () => {
  expect(await verifyWebhook("whsec_123", "halo", "abcd")).toBe(false);
});
