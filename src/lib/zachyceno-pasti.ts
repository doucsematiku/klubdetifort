// Odeslání, která past na roboty odložila, nezahazujeme beze stopy (WEB-FORMULAR, 8. 12. 2026):
// zapíšou se do záložky „Zachyceno pastí“ ve stejném Sheetu jako ostatní formuláře, bez e-mailů.
// Když se mezi nimi objeví člověk, dá se mu ozvat odtud.
import { google } from "googleapis";

const ZALOZKA = "Zachyceno pastí";
const MAX_OBSAH = 5000;

function getSheetsClient() {
  const credsB64 = process.env.GOOGLE_CREDENTIALS;
  if (!credsB64) return null;
  const creds = JSON.parse(Buffer.from(credsB64, "base64").toString("utf-8"));
  const auth = new google.auth.JWT({
    email: creds.client_email,
    key: creds.private_key,
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });
  return google.sheets({ version: "v4", auth });
}

function prvni(p: Record<string, unknown>, klice: string[]): string {
  for (const k of klice) {
    const v = p[k];
    if (typeof v === "string" && v.trim()) return v.trim();
  }
  return "";
}

export async function zapsatZachycene(formular: string, payload: object, ip: string): Promise<void> {
  const p = payload as Record<string, unknown>;
  let obsah = "";
  try {
    obsah = JSON.stringify(p).slice(0, MAX_OBSAH);
  } catch {
    obsah = "(obsah nejde převést na text)";
  }
  console.error(`[past-na-roboty] ${formular}: odeslání odloženo jako robot, ukládám do záložky „${ZALOZKA}“`);

  const sheets = getSheetsClient();
  const sheetId = process.env.GOOGLE_SHEET_ID;
  if (!sheets || !sheetId) {
    console.error(`[past-na-roboty] ${formular}: chybí Google Sheets, odložené odeslání zůstává jen v logu:`, obsah);
    return;
  }

  try {
    const meta = await sheets.spreadsheets.get({ spreadsheetId: sheetId });
    const existuje = (meta.data.sheets || []).some((s) => s.properties?.title === ZALOZKA);
    if (!existuje) {
      await sheets.spreadsheets.batchUpdate({
        spreadsheetId: sheetId,
        requestBody: { requests: [{ addSheet: { properties: { title: ZALOZKA } } }] },
      });
      await sheets.spreadsheets.values.update({
        spreadsheetId: sheetId,
        range: `${ZALOZKA}!A1`,
        valueInputOption: "RAW",
        requestBody: {
          values: [["Zachyceno", "Formulář", "Telefon", "E-mail", "Jméno", "Celé odeslání", "IP"]],
        },
      });
    }
    await sheets.spreadsheets.values.append({
      spreadsheetId: sheetId,
      range: `${ZALOZKA}!A:G`,
      // RAW: text se nepřevádí na vzorce ani data
      valueInputOption: "RAW",
      insertDataOption: "INSERT_ROWS",
      requestBody: {
        values: [
          [
            new Date().toISOString(),
            formular,
            prvni(p, ["phone", "telefon", "phone-1"]),
            prvni(p, ["email", "email-1"]),
            prvni(p, ["parentName", "rodicJmeno", "name"]),
            obsah,
            ip,
          ],
        ],
      },
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error(`[past-na-roboty] ${formular}: zápis do Sheetu selhal (${msg}), odložené odeslání:`, obsah);
  }
}
