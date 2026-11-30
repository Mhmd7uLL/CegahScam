// Akun sementara yang disimpan di perangkat, supaya alur daftar -> masuk bisa dipakai
// sebelum backend punya endpoint akun. Kata sandi tidak disimpan, hanya hash SHA-256 + salt.
// TODO: ganti seluruh isi file ini dengan panggilan API autentikasi backend.

import { DEMO_USERNAME } from "./historyDummy";

const ACCOUNTS_KEY = "cegahscam:accounts";
const DEMO_PASSWORD = "123";

type StoredAccount = { salt: string; hash: string };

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
  const data = new TextEncoder().encode(`${salt}:${password}`);
  return toHex(await crypto.subtle.digest("SHA-256", data));
}

export function isDemoAccount(username: string) {
  return normalize(username) === DEMO_USERNAME;
}

export function accountExists(username: string) {
  return isDemoAccount(username) || normalize(username) in readAccounts();
}

export async function registerAccount(username: string, password: string) {
  const salt = toHex(crypto.getRandomValues(new Uint8Array(16)).buffer);
  const accounts = readAccounts();
  accounts[normalize(username)] = { salt, hash: await hashPassword(password, salt) };
  writeAccounts(accounts);
}

export async function verifyAccount(username: string, password: string) {
  if (isDemoAccount(username)) return password === DEMO_PASSWORD;
  const account = readAccounts()[normalize(username)];
  if (!account) return false;
  return (await hashPassword(password, account.salt)) === account.hash;
}

export async function changePassword(username: string, password: string) {
  if (isDemoAccount(username)) return false;
  const accounts = readAccounts();
  if (!accounts[normalize(username)]) return false;
  const salt = toHex(crypto.getRandomValues(new Uint8Array(16)).buffer);
  accounts[normalize(username)] = { salt, hash: await hashPassword(password, salt) };
  writeAccounts(accounts);
  return true;
}

export function deleteAccount(username: string) {
  const accounts = readAccounts();
  delete accounts[normalize(username)];
  writeAccounts(accounts);
}
