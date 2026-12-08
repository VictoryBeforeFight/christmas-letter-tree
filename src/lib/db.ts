import { neon } from "@neondatabase/serverless";
import crypto from "crypto";

let _sql: ReturnType<typeof neon> | null = null;

function getSql() {
  if (!_sql) _sql = neon(process.env.DATABASE_URL!);
  return _sql;
}

export type Tree = {
  id: string;
  slug: string;
  secret: string;
  owner_name: string;
  created_at: string;
};

export type Letter = {
  id: string;
  tree_id: string;
  author_name: string | null;
  is_anonymous: boolean;
  message: string;
  created_at: string;
};

function randomCode(bytes: number) {
  return crypto.randomBytes(bytes).toString("base64url");
}

// Crockford-style base32 (no '-', '_', or ambiguous I/L/O/U) so the secret
// can double as a login code people type by hand without ambiguity.
const SECRET_ALPHABET = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
function randomSecret(bytes: number) {
  const buf = crypto.randomBytes(bytes);
  let bits = 0;
  let value = 0;
  let out = "";
  for (const byte of buf) {
    value = (value << 8) | byte;
    bits += 8;
    while (bits >= 5) {
      out += SECRET_ALPHABET[(value >>> (bits - 5)) & 31];
      bits -= 5;
    }
  }
  if (bits > 0) {
    out += SECRET_ALPHABET[(value << (5 - bits)) & 31];
  }
  return out;
}

export async function createTree(ownerName: string): Promise<Tree> {
  const sql = getSql();
  const id = crypto.randomUUID();
  const slug = randomCode(5);
  const secret = randomSecret(12);
  const rows = (await sql`
    INSERT INTO trees (id, slug, secret, owner_name)
    VALUES (${id}, ${slug}, ${secret}, ${ownerName})
    RETURNING id, slug, secret, owner_name, created_at
  `) as Tree[];
  return rows[0];
}

export async function getTreeBySlug(slug: string): Promise<Tree | undefined> {
  const sql = getSql();
  const rows = (await sql`
    SELECT id, slug, secret, owner_name, created_at FROM trees WHERE slug = ${slug}
  `) as Tree[];
  return rows[0];
}

export async function addLetter(
  treeId: string,
  authorName: string | null,
  isAnonymous: boolean,
  message: string
): Promise<void> {
  const sql = getSql();
  await sql`
    INSERT INTO letters (id, tree_id, author_name, is_anonymous, message)
    VALUES (${crypto.randomUUID()}, ${treeId}, ${
    isAnonymous ? null : authorName
  }, ${isAnonymous}, ${message})
  `;
}

export async function countLetters(treeId: string): Promise<number> {
  const sql = getSql();
  const rows = (await sql`
    SELECT COUNT(*)::int as c FROM letters WHERE tree_id = ${treeId}
  `) as { c: number }[];
  return rows[0].c;
}

export async function getLetters(treeId: string): Promise<Letter[]> {
  const sql = getSql();
  const rows = (await sql`
    SELECT id, tree_id, author_name, is_anonymous, message, created_at
    FROM letters WHERE tree_id = ${treeId} ORDER BY created_at ASC
  `) as Letter[];
  return rows;
}
