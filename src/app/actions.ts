"use server";

import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { addLetter, createTree, getTreeBySlug } from "@/lib/db";

export async function createTreeAction(formData: FormData) {
  const ownerName = String(formData.get("ownerName") ?? "").trim();
  if (!ownerName) {
    throw new Error("이름을 입력해주세요.");
  }
  const tree = await createTree(ownerName.slice(0, 40));

  const cookieStore = await cookies();
  cookieStore.set(`owner_${tree.slug}`, tree.secret, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: `/t/${tree.slug}`,
    maxAge: 60 * 60 * 24 * 400,
  });

  redirect(`/t/${tree.slug}?new=1`);
}

export async function loginOwnerAction(formData: FormData) {
  const slug = String(formData.get("slug") ?? "").trim();
  const code = String(formData.get("code") ?? "")
    .trim()
    .replace(/[\s-]/g, "");

  const tree = await getTreeBySlug(slug);
  if (!tree || !code || tree.secret !== code) {
    redirect(`/t/${slug}?loginError=1`);
  }

  const cookieStore = await cookies();
  cookieStore.set(`owner_${slug}`, tree.secret, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: `/t/${slug}`,
    maxAge: 60 * 60 * 24 * 400,
  });

  redirect(`/t/${slug}`);
}

export async function submitLetterAction(formData: FormData) {
  const slug = String(formData.get("slug") ?? "");
  const message = String(formData.get("message") ?? "").trim();
  const isAnonymous = formData.get("anonymous") === "on";
  const authorName = String(formData.get("authorName") ?? "").trim();

  const tree = await getTreeBySlug(slug);
  if (!tree) {
    throw new Error("트리를 찾을 수 없어요.");
  }
  if (!message) {
    throw new Error("편지 내용을 입력해주세요.");
  }
  if (!isAnonymous && !authorName) {
    throw new Error("이름을 입력하거나 익명을 선택해주세요.");
  }

  await addLetter(
    tree.id,
    authorName.slice(0, 40) || null,
    isAnonymous,
    message.slice(0, 2000)
  );

  redirect(`/t/${slug}?sent=1`);
}
