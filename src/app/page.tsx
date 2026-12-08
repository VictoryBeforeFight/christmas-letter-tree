import { createTreeAction } from "@/app/actions";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-6 py-16">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="text-7xl mb-4 drop-shadow-[0_4px_10px_rgba(0,0,0,0.4)]">
            🎄
          </div>
          <h1 className="text-4xl font-heading text-accent-gold drop-shadow-[0_2px_6px_rgba(212,175,55,0.35)]">
            크리스마스 편지 트리
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-foreground/80">
            나만의 트리를 만들고 링크를 친구들에게 보내보세요.
            <br />
            이름을 남기든 익명으로 남기든, 모두가 편지를 달아줄 수 있어요.
            <br />
            편지는{" "}
            <span className="text-accent-gold font-semibold">
              12월 25일 00시
            </span>
            가 되어야 열어볼 수 있답니다. 🎁
          </p>
        </div>

        <form
          action={createTreeAction}
          className="rounded-2xl border border-panel-border bg-gradient-to-b from-panel to-[#0c2018] p-6 shadow-xl shadow-black/40 ring-1 ring-accent-gold/10"
        >
          <label
            htmlFor="ownerName"
            className="block text-sm font-medium mb-2"
          >
            트리 주인의 이름
          </label>
          <input
            id="ownerName"
            name="ownerName"
            type="text"
            required
            maxLength={40}
            placeholder="예: 민지"
            className="w-full rounded-lg border border-panel-border bg-background px-4 py-2.5 text-sm outline-none transition-colors focus:border-accent-gold"
          />
          <button
            type="submit"
            className="mt-4 w-full rounded-xl bg-gradient-to-b from-accent to-accent-dark px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-accent/30 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-accent/40 active:translate-y-0"
          >
            내 트리 만들기 🎁
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-foreground/50">
          트리를 만들면 링크가 하나 생겨요. 그 링크를 그대로 친구들에게
          공유하면 돼요 — 지금 이 브라우저에서는 자동으로 트리 주인으로
          기억되니, 같은 링크를 다른 사람이 열면 편지 쓰는 화면이 보여요.
        </p>
      </div>
    </main>
  );
}
