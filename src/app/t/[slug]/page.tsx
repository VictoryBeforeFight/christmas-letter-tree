import { notFound } from "next/navigation";
import { getTreeBySlug } from "@/lib/db";
import { submitLetterAction } from "@/app/actions";

export default async function PublicTreePage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ sent?: string }>;
}) {
  const { slug } = await params;
  const { sent } = await searchParams;
  const tree = await getTreeBySlug(slug);
  if (!tree) notFound();

  if (sent === "1") {
    return (
      <main className="flex flex-1 flex-col items-center justify-center px-6 py-16 text-center">
        <div className="text-6xl mb-4">💌</div>
        <h1 className="text-2xl font-bold text-accent-gold">
          편지를 트리에 달았어요!
        </h1>
        <p className="mt-3 text-sm text-foreground/80">
          {tree.owner_name}님이 12월 25일 00시에 읽게 될 거예요. 🎄
        </p>

        <a
          href="/"
          className="mt-8 inline-block w-full max-w-xs rounded-lg bg-accent px-4 py-2.5 text-center text-sm font-semibold text-white transition hover:opacity-90"
        >
          나도 내 트리 만들기 🎄
        </a>
        <a
          href={`/t/${slug}`}
          className="mt-4 text-sm underline text-accent-gold"
        >
          편지 한 장 더 달기
        </a>
      </main>
    );
  }

  return (
    <main className="flex flex-1 flex-col items-center justify-center px-6 py-16">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">🎄</div>
          <h1 className="text-2xl font-bold text-accent-gold">
            {tree.owner_name}의 크리스마스 트리
          </h1>
          <p className="mt-3 text-sm text-foreground/80">
            이름을 남기거나, 몰래 익명으로 편지를 달아줄 수 있어요.
            <br />
            편지는 12월 25일 00시에 공개돼요.
          </p>
        </div>

        <form
          action={submitLetterAction}
          className="rounded-2xl border border-panel-border bg-panel p-6 shadow-lg space-y-4"
        >
          <input type="hidden" name="slug" value={slug} />

          <div>
            <label
              htmlFor="authorName"
              className="block text-sm font-medium mb-2"
            >
              보내는 사람
            </label>
            <input
              id="authorName"
              name="authorName"
              type="text"
              maxLength={40}
              placeholder="이름 (익명이면 비워두세요)"
              className="w-full rounded-lg border border-panel-border bg-background px-4 py-2.5 text-sm outline-none focus:border-accent-gold"
            />
            <label className="mt-2 flex items-center gap-2 text-xs text-foreground/70">
              <input
                type="checkbox"
                name="anonymous"
                className="h-4 w-4 accent-accent"
              />
              익명으로 보내기
            </label>
          </div>

          <div>
            <label
              htmlFor="message"
              className="block text-sm font-medium mb-2"
            >
              편지 내용
            </label>
            <textarea
              id="message"
              name="message"
              required
              maxLength={2000}
              rows={6}
              placeholder="따뜻한 한마디를 남겨주세요 🎁"
              className="w-full rounded-lg border border-panel-border bg-background px-4 py-2.5 text-sm outline-none focus:border-accent-gold"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
          >
            트리에 편지 달기 🎀
          </button>
        </form>
      </div>
    </main>
  );
}
