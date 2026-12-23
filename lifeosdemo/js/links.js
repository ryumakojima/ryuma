// 外のアプリを開くリンク。どれもボタンを押したときだけ使う。

export const BRING_SHORTCUT = 'LifeOS Bring';

/** Googleカレンダーの予定作成画面。保存するかは本人がその画面で決める。 */
export function googleCalendarUrl(block, base, timeZone) {
  const stamp = (min) => {
    const d = new Date(base.getFullYear(), base.getMonth(), base.getDate(), 0, min);
    const p = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}T${p(d.getHours())}${p(d.getMinutes())}00`;
  };
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: block.title,
    dates: `${stamp(block.start)}/${stamp(block.end)}`,
    details: `LIFE OSの提案: ${block.reasons.join(' / ')}`,
  });
  if (timeZone) params.set('ctz', timeZone);
  return `https://calendar.google.com/calendar/render?${params}`;
}

/** Bring!に1品追加するショートカットを呼ぶ。URLSearchParams は空白を + にするので使わない。 */
export function bringUrl(item) {
  return `shortcuts://run-shortcut?name=${encodeURIComponent(BRING_SHORTCUT)}&input=text&text=${encodeURIComponent(item)}`;
}
