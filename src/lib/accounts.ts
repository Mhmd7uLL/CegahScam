// Akun sementara yang disimpan di perangkat, supaya alur daftar -> masuk bisa dipakai
// sebelum backend punya endpoint akun. Kata sandi tidak disimpan, hanya hash PBKDF2 + salt.
// TODO: ganti seluruh isi file ini dengan panggilan API autentikasi backend.

import { DEMO_USERNAME } from "./historyDummy";

const ACCOUNTS_KEY = "cegahscam:accounts";
const DEMO_PASSWORD = "123";

// v2 = PBKDF2; akun tanpa `v` memakai SHA-256 lama dan diperbarui saat berhasil masuk.
type StoredAccount = { salt: string; hash: string; v?: 2 };

const PBKDF2_ITERATIONS = 310_000;

function normalize(username: string) {
  return username.trim().toLowerCase();
}

function readAccounts(): Record<string, StoredAccount> {
  try {
    return JSON.parse(localStorage.getItem(ACCOUNTS_KEY) ?? "{}") as Record<string, StoredAccount>;
  } catch {
    return {};
  }
}

function writeAccounts(accounts: Record<string, StoredAccount>) {
  localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
}

function toHex(buffer: ArrayBuffer) {
  return Array.from(new Uint8Array(buffer), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function hashPassword(password: string, salt: string) {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, [
    "deriveBits",
  ]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", salt: encoder.encode(salt), iterations: PBKDF2_ITERATIONS, hash: "SHA-256" },
    key,
    256,
  );
  return toHex(bits);
}

async function legacyHash(password: string, salt: string) {
  const data = new TextEncoder().encode(`${salt}:${password}`);
  return toHex(await crypto.subtle.digest("SHA-256", data));
}

async function storePassword(username: string, password: string) {
  const salt = toHex(crypto.getRandomValues(new Uint8Array(16)).buffer);
  const accounts = readAccounts();
  accounts[normalize(username)] = { salt, hash: await hashPassword(password, salt), v: 2 };
  writeAccounts(accounts);
}

export function isDemoAccount(username: string) {
  return normalize(username) === DEMO_USERNAME;
}

export function accountExists(username: string) {
  return isDemoAccount(username) || normalize(username) in readAccounts();
}

export async function registerAccount(username: string, password: string) {
  await storePassword(username, password);
}

export async function verifyAccount(username: string, password: string) {
  if (isDemoAccount(username)) return password === DEMO_PASSWORD;
  const account = readAccounts()[normalize(username)];
  if (!account) return false;
  if (account.v === 2) return (await hashPassword(password, account.salt)) === account.hash;
  const ok = (await legacyHash(password, account.salt)) === account.hash;
  if (ok) await storePassword(username, password);
  return ok;
}

export async function changePassword(username: string, password: string) {
  if (isDemoAccount(username)) return false;
  if (!readAccounts()[normalize(username)]) return false;
  await storePassword(username, password);
  return true;
}

export function deleteAccount(username: string) {
  const accounts = readAccounts();
  delete accounts[normalize(username)];
  writeAccounts(accounts);
}
