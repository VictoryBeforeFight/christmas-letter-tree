import { notFound } from "next/navigation";
import { cookies, headers } from "next/headers";
import { getTreeBySlug, getLetters, countLetters } from "@/lib/db";
import { getUnlockDate, isUnlocked } from "@/lib/unlock";
import { submitLetterAction, loginOwnerAction } from "@/app/actions";
import Countdown from "@/components/Countdown";
import OrnamentTree from "@/components/OrnamentTree";

function formatCode(secret: string) {
  return secret.match(/.{1,4}/g)?.join("-") ?? secret;
}

export default async function TreePage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ new?: string; sent?: string; loginError?: string }>;
}) {
  const { slug } = await params;
  const { new: isNew, sent, loginError } = await searchParams;
  const tree = await getTreeBySlug(slug);
  if (!tree) notFound();

  const cookieStore = await cookies();
  const isOwner = cookieStore.get(`owner_${slug}`)?.value === tree.secret;

  if (isOwner) {
    const h = await headers();
    const host = h.get("host") ?? "";
    const proto = h.get("x-forwarded-proto") ?? "http";
    const shareUrl = `${proto}://${host}/t/${slug}`;

    const unlocked = isUnlocked();
    const count = await countLetters(tree.id);
    const letters = unlocked ? await getLetters(tree.id) : [];
    const unlockIso = getUnlockDate().toISOString();

    return (
      <main className="flex flex-1 flex-col items-center px-6 py-16">
        <div className="w-full max-w-lg">
          <div className="text-center mb-8">
            <div className="text-6xl mb-4">🎄</div>
            <h1 className="text-3xl font-heading text-accent-gold drop-shadow-[0_2px_6px_rgba(212,175,55,0.3)]">
              {tree.owner_name}의 편지함
            </h1>
          </div>

          {isNew === "1" && (
            <div className="mb-6 rounded-2xl border border-accent-gold/60 bg-gradient-to-b from-panel to-[#0c2018] p-5 text-sm shadow-lg shadow-black/30">
              <p className="font-semibold text-accent-gold mb-3">
                🎁 트리가 만들어졌어요! 이 링크를 친구들에게 공유하세요.
              </p>
              <code className="block break-all rounded-lg bg-background px-3 py-2 text-xs">
                {shareUrl}
              </code>
              <p className="mt-3 text-xs text-foreground/60">
                이 브라우저에서는 자동으로 트리 주인으로 기억돼요. 같은
                링크를 열어보는 다른 사람에게는 편지 쓰는 화면이 보여요.
              </p>
              <p className="mt-4 font-semibold text-accent-gold text-xs">
                🔑 다른 기기(핸드폰, 다른 브라우저 등)에서도 편지함을
                열어보려면 이 로그인 코드를 꼭 저장해두세요. 쿠키가
                지워지면 이 코드가 없으면 복구할 수 없어요.
              </p>
              <code className="mt-2 block break-all rounded-lg bg-background px-3 py-2 text-sm tracking-wider text-accent-gold">
                {formatCode(tree.secret)}
              </code>
            </div>
          )}

          <details className="mb-6 rounded-xl border border-panel-border bg-panel/60 px-4 py-3 text-xs text-foreground/70">
            <summary className="cursor-pointer select-none font-medium text-foreground/80">
              🔑 다른 기기 로그인 코드 다시 보기
            </summary>
            <p className="mt-2">
              이 코드를 다른 기기의 같은 링크({shareUrl})에서 "내 트리인가요?
              로그인" 화면에 입력하면 그 기기에서도 주인으로 인식돼요.
            </p>
            <code className="mt-2 block break-all rounded-lg bg-background px-3 py-2 text-sm tracking-wider text-accent-gold">
              {formatCode(tree.secret)}
            </code>
          </details>

          {!unlocked ? (
            <div className="rounded-2xl border border-panel-border bg-gradient-to-b from-panel to-[#0c2018] p-8 text-center shadow-xl shadow-black/40 ring-1 ring-accent-gold/10">
              <p className="text-sm text-foreground/80">
                아직 열어볼 수 없어요. 12월 25일 00시(KST)에 공개돼요.
              </p>
              <div className="mt-6">
                <Countdown unlockIso={unlockIso} />
              </div>
              <div className="mt-6">
                <OrnamentTree count={count} />
              </div>
              <p className="mt-2 text-sm text-accent-gold">
                편지 {count}개가 트리에 걸렸어요 🎀
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="rounded-2xl border border-panel-border bg-gradient-to-b from-panel to-[#0c2018] p-6 text-center shadow-xl shadow-black/40 ring-1 ring-accent-gold/10">
                <OrnamentTree count={letters.length} />
                <p className="mt-2 text-sm text-accent-gold">
                  메리 크리스마스! 편지 {letters.length}개가 도착했어요 🎅
                </p>
              </div>
              {letters.length === 0 && (
                <p className="text-center text-sm text-foreground/60">
                  아직 도착한 편지가 없어요.
                </p>
              )}
              {letters.map((letter) => (
                <div
                  key={letter.id}
                  className="rounded-2xl border border-panel-border bg-panel p-5 shadow-lg shadow-black/20"
                >
                  <p className="text-sm font-semibold text-accent-gold">
                    {letter.is_anonymous ? "익명" : letter.author_name}
                  </p>
                  <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed">
                    {letter.message}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    );
  }

  if (sent === "1") {
    const count = await countLetters(tree.id);
    return (
      <main className="flex flex-1 flex-col items-center justify-center px-6 py-16 text-center">
        <div className="text-6xl mb-4 drop-shadow-[0_4px_10px_rgba(0,0,0,0.4)]">
          💌
        </div>
        <h1 className="text-3xl font-heading text-accent-gold drop-shadow-[0_2px_6px_rgba(212,175,55,0.3)]">
          편지를 트리에 달았어요!
        </h1>
        <p className="mt-3 text-sm text-foreground/80">
          {tree.owner_name}님이 12월 25일 00시에 읽게 될 거예요. 🎄
        </p>

        <div className="mt-6">
          <OrnamentTree count={count} />
        </div>
        <p className="mt-2 text-sm text-accent-gold">
          지금까지 {count}개의 편지가 모였어요
        </p>

        <a
          href="/"
          className="mt-8 inline-block w-full max-w-xs rounded-xl bg-gradient-to-b from-accent to-accent-dark px-4 py-3 text-center text-sm font-semibold text-white shadow-lg shadow-accent/30 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-accent/40"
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
          <div className="text-7xl mb-4 drop-shadow-[0_4px_10px_rgba(0,0,0,0.4)]">
            🎄
          </div>
          <h1 className="text-3xl font-heading text-accent-gold drop-shadow-[0_2px_6px_rgba(212,175,55,0.3)]">
            {tree.owner_name}의 크리스마스 트리
          </h1>
          <p className="mt-3 text-sm text-foreground/80">
            이름을 남기거나, 몰래 익명으로 편지를 달아줄 수 있어요.
            <br />
            편지는 12월 25일 00시에 공개돼요.
          </p>
          <a
            href="/"
            className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-accent-gold/40 px-4 py-1.5 text-xs font-medium text-accent-gold transition-colors hover:bg-accent-gold/10"
          >
            🎄 나도 내 트리 만들기
          </a>
        </div>

        <form
          action={submitLetterAction}
          className="rounded-2xl border border-panel-border bg-gradient-to-b from-panel to-[#0c2018] p-6 shadow-xl shadow-black/40 ring-1 ring-accent-gold/10 space-y-4"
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
              className="w-full rounded-lg border border-panel-border bg-background px-4 py-2.5 text-sm outline-none transition-colors focus:border-accent-gold"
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
              className="w-full rounded-lg border border-panel-border bg-background px-4 py-2.5 text-sm outline-none transition-colors focus:border-accent-gold"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-gradient-to-b from-accent to-accent-dark px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-accent/30 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-accent/40 active:translate-y-0"
          >
            트리에 편지 달기 🎀
          </button>
        </form>

        <details
          open={loginError === "1" || undefined}
          className="mt-6 rounded-xl border border-panel-border bg-panel/60 px-4 py-3 text-xs text-foreground/70"
        >
          <summary className="cursor-pointer select-none font-medium text-foreground/80">
            🔑 내가 만든 트리인가요? 로그인
          </summary>
          {loginError === "1" && (
            <p className="mt-3 text-accent">
              코드가 올바르지 않아요. 다시 확인해주세요.
            </p>
          )}
          <form action={loginOwnerAction} className="mt-3 space-y-2">
            <input type="hidden" name="slug" value={slug} />
            <input
              name="code"
              type="text"
              placeholder="로그인 코드 입력"
              className="w-full rounded-lg border border-panel-border bg-background px-3 py-2 text-xs tracking-wider outline-none transition-colors focus:border-accent-gold"
            />
            <button
              type="submit"
              className="w-full rounded-lg bg-panel-border/60 px-3 py-2 text-xs font-semibold transition-colors hover:bg-panel-border"
            >
              로그인
            </button>
          </form>
        </details>
      </div>
    </main>
  );
}
