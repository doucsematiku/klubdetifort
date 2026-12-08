// Past na roboty ve formulářích (WEB-FORMULAR, 8. 12. 2026; stejná oprava jako na doucsematiku.cz).
// Vyplněné skryté pole samo o sobě robota neprozradí – prohlížeč (hlavně iPhone) ho lidem
// umí vyplnit automaticky. Za robota bereme jen odeslání, kde je vyplněná past, chybí český
// nebo slovenský telefon a někde v odeslání je odkaz. Soubor nemá importy, aby ho
// node --test načetl bez překladu (scripts/past-na-roboty.test.mjs).

const TELEFON_CZ_SK = /^(?:(?:\+|00)?42[01])?[2-9]\d{8}$|^09\d{8}$/;
const ODKAZ = /https?:\/\/|www\.|\[url|<a\s/i;
const NASE_POLE = /^(?:source_url|puvod|utm_|turnstile_token|_t$)/;

function text(hodnota: unknown): string {
  if (hodnota == null) return "";
  if (typeof hodnota === "object") {
    try {
      return JSON.stringify(hodnota);
    } catch {
      return "";
    }
  }
  return String(hodnota);
}

export function pastVyplnena(payload: object): boolean {
  const p = payload as Record<string, unknown>;
  return Boolean(text(p.website).trim() || text(p.url_field).trim());
}

export function jeRobot(payload: object): boolean {
  if (!pastVyplnena(payload)) return false;
  const p = payload as Record<string, unknown>;
  const telefon = text(p.phone ?? p["phone-1"] ?? p.telefon).replace(/[^\d+]/g, "");
  if (TELEFON_CZ_SK.test(telefon)) return false;
  return Object.entries(p).some(([pole, hodnota]) => !NASE_POLE.test(pole) && ODKAZ.test(text(hodnota)));
}

/** Odesláno do 2 s od načtení formuláře. Jen pro log – hodiny telefonu a serveru se liší, nic se kvůli tomu nezahazuje. */
export function rychleOdeslani(nacteno: unknown, ted: number = Date.now()): boolean {
  const n = Number(nacteno);
  return Number.isFinite(n) && n > 0 && ted - n < 2000;
}
