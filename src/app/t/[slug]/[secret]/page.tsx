import { notFound } from "next/navigation";
import { headers } from "next/headers";
import { getTreeBySlugAndSecret, getLetters, countLetters } from "@/lib/db";
import { getUnlockDate, isUnlocked } from "@/lib/unlock";
import Countdown from "@/components/Countdown";

export default async function OwnerTreePage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string; secret: string }>;
  searchParams: Promise<{ new?: string }>;
}) {
  const { slug, secret } = await params;
  const { new: isNew } = await searchParams;
  const tree = await getTreeBySlugAndSecret(slug, secret);
  if (!tree) notFound();

  const h = await headers();
  const host = h.get("host") ?? "";
  const proto = h.get("x-forwarded-proto") ?? "http";
  const publicUrl = `${proto}://${host}/t/${slug}`;
  const ownerUrl = `${proto}://${host}/t/${slug}/${secret}`;

  const unlocked = isUnlocked();
  const count = await countLetters(tree.id);
  const letters = unlocked ? await getLetters(tree.id) : [];
  const unlockIso = getUnlockDate().toISOString();

  return (
    <main className="flex flex-1 flex-col items-center px-6 py-16">
      <div className="w-full max-w-lg">
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">🎄</div>
          <h1 className="text-2xl font-bold text-accent-gold">
            {tree.owner_name}의 편지함
          </h1>
        </div>

        {isNew === "1" && (
          <div className="mb-6 rounded-2xl border border-accent-gold bg-panel p-5 text-sm">
            <p className="font-semibold text-accent-gold mb-3">
              🎁 트리가 만들어졌어요! 이 두 링크를 꼭 저장해두세요.
            </p>
            <p className="mb-1 text-foreground/70">
              친구들에게 보낼 공유 링크
            </p>
            <code className="block break-all rounded-lg bg-background px-3 py-2 text-xs">
              {publicUrl}
            </code>
            <p className="mt-3 mb-1 text-foreground/70">
              나만 보는 비밀 링크 (지금 이 페이지)
            </p>
            <code className="block break-all rounded-lg bg-background px-3 py-2 text-xs">
              {ownerUrl}
            </code>
          </div>
        )}

        {!unlocked ? (
          <div className="rounded-2xl border border-panel-border bg-panel p-8 text-center">
            <p className="text-sm text-foreground/80">
              아직 열어볼 수 없어요. 12월 25일 00시(KST)에 공개돼요.
            </p>
            <div className="mt-6">
              <Countdown unlockIso={unlockIso} />
            </div>
            <p className="mt-6 text-sm text-accent-gold">
              지금까지{" "}
              <span className="font-bold">{count}</span>개의 편지가
              쌓였어요 🎀
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-center text-sm text-accent-gold">
              메리 크리스마스! 편지 {letters.length}개가 도착했어요 🎅
            </p>
            {letters.length === 0 && (
              <p className="text-center text-sm text-foreground/60">
                아직 도착한 편지가 없어요.
              </p>
            )}
            {letters.map((letter) => (
              <div
                key={letter.id}
                className="rounded-2xl border border-panel-border bg-panel p-5"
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
