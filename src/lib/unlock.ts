// 매년 12월 25일 00:00 KST(UTC+9)에 편지함이 열립니다.
export function getUnlockDate(now: Date = new Date()): Date {
  const kstYear = Number(
    new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Seoul",
      year: "numeric",
    }).format(now)
  );
  // 12/25 00:00 KST == 12/24 15:00 UTC
  let unlock = new Date(Date.UTC(kstYear, 11, 24, 15, 0, 0));
  if (now.getTime() >= unlock.getTime()) {
    unlock = new Date(Date.UTC(kstYear + 1, 11, 24, 15, 0, 0));
  }
  return unlock;
}

// 이번 크리스마스가 지났으면(00시 이후) 계속 true를 반환합니다.
export function isUnlocked(now: Date = new Date()): boolean {
  const kstYear = Number(
    new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Seoul",
      year: "numeric",
    }).format(now)
  );
  const unlock = new Date(Date.UTC(kstYear, 11, 24, 15, 0, 0));
  return now.getTime() >= unlock.getTime();
}
