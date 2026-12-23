import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { google } from "googleapis";
import { jeRobot, rychleOdeslani } from "@/lib/past-na-roboty";
import { zapsatZachycene } from "@/lib/zachyceno-pasti";

const resend = new Resend(process.env.RESEND_API_KEY);

function getGoogleSheetsClient() {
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

async function appendToSheet(body: ContactPayload, gradeLabels: Record<string, string>, ivLabels: Record<string, string>) {
  const sheets = getGoogleSheetsClient();
  const sheetId = process.env.GOOGLE_SHEET_ID;
  if (!sheets || !sheetId) {
    console.error("Google Sheets config missing:", { hasSheets: !!sheets, hasSheetId: !!sheetId, hasCreds: !!process.env.GOOGLE_CREDENTIALS });
    return;
  }

  try {
    const existing = await sheets.spreadsheets.values.get({
      spreadsheetId: sheetId,
      range: "List 1!A:A",
    });
    const lastRow = (existing.data.values || []).length;

    await sheets.spreadsheets.values.update({
      spreadsheetId: sheetId,
      range: `List 1!A${lastRow + 1}`,
      valueInputOption: "USER_ENTERED",
      requestBody: {
        values: [
          [
            new Date().toISOString(),
            body.phone,
            body.email,
            body.parentName,
            "",
            ivLabels[body.ivStatus] ?? body.ivStatus,
            "web",
            gradeLabels[body.childGrade] ?? body.childGrade,
            "",
            body.message || "",
            "",
            body.childName ? `dítě: ${body.childName}` : "",
          ],
        ],
      },
    });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error("Google Sheets append error:", msg);
  }
}

interface ContactPayload {
  parentName: string;
  email: string;
  phone: string;
  childName: string;
  childGrade: string;
  ivStatus: string;
  message: string;
  gdpr: boolean;
}

/** Text z formuláře bezpečně do HTML mailu. */
function html(text: string | undefined): string {
  return String(text ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Simple in-memory rate limiter
const submissions = new Map<string, number>();
const RATE_LIMIT_MS = 60_000; // 1 minute between submissions

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for") ?? "unknown";

    // Rate limiting
    const lastSubmission = submissions.get(ip);
    if (lastSubmission && Date.now() - lastSubmission < RATE_LIMIT_MS) {
      return NextResponse.json(
        { error: "Příliš mnoho požadavků. Zkuste to za chvíli." },
        { status: 429 }
      );
    }

    const body = (await req.json()) as ContactPayload & { website?: string; _t?: number };

    // Past na roboty: vyplněné skryté pole samo nestačí (prohlížeč ho lidem vyplní automaticky).
    // Robota nezahazujeme beze stopy – uloží se do záložky „Zachyceno pastí“, bez e-mailů.
    if (jeRobot(body)) {
      await zapsatZachycene("kontakt", body, ip);
      return NextResponse.json({ success: true });
    }

    // Rychlé odeslání (< 2 s) už nezahazujeme – hodiny telefonu a serveru se liší; jen do logu.
    if (rychleOdeslani(body._t)) {
      console.warn("[kontakt] odesláno do 2 s od načtení – zpracováno normálně");
    }

    // Server-side validation
    if (!body.parentName?.trim() || !body.email?.trim() || !body.phone?.trim()) {
      return NextResponse.json(
        { error: "Vyplňte prosím všechna povinná pole." },
        { status: 400 }
      );
    }

    if (!body.gdpr) {
      return NextResponse.json(
        { error: "Je potřeba souhlasit se zpracováním údajů." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        { error: "Zadejte prosím platný e-mail." },
        { status: 400 }
      );
    }

    const gradeLabels: Record<string, string> = {
      "1": "1. třída",
      "2": "2. třída",
      "3": "3. třída",
      "4": "4. třída",
      "5": "5. třída",
    };

    // Klíče musí sedět s volbami v ContactForm.tsx.
    const ivLabels: Record<string, string> = {
      ano: "Ano, máme schválené IV",
      planuji: "Teprve plánujeme",
      zajima: "Chceme se dozvědět víc",
    };

    // Texty od rodičů jdou do HTML mailu vždy ošetřené.
    const jmeno = html(body.parentName);
    const email = html(body.email);
    const telefon = html(body.phone);
    const dite = html(body.childName);
    const rocnik = html(gradeLabels[body.childGrade] ?? body.childGrade);
    const iv = html(ivLabels[body.ivStatus] ?? body.ivStatus);
    const zprava = html(body.message);

    // Append to Google Sheet first (so it's saved even if email fails)
    await appendToSheet(body, gradeLabels, ivLabels);

    // Send notification to admin
    await resend.emails.send({
      from: "Klub Fořt <noreply@klubdetifort.cz>",
      to: "reditel@doucse.cz",
      cc: "nela@doucse.cz",
      replyTo: body.email,
      subject: `Nový zájemce: ${body.parentName}`,
      html: `
        <h2>Nový zájemce o Vzdělávací klub Farma Fořt</h2>
        <table style="border-collapse:collapse;font-family:sans-serif;">
          <tr><td style="padding:6px 12px;font-weight:bold;">Rodič:</td><td style="padding:6px 12px;">${jmeno}</td></tr>
          <tr><td style="padding:6px 12px;font-weight:bold;">Email:</td><td style="padding:6px 12px;"><a href="mailto:${email}">${email}</a></td></tr>
          <tr><td style="padding:6px 12px;font-weight:bold;">Telefon:</td><td style="padding:6px 12px;"><a href="tel:${telefon}">${telefon}</a></td></tr>
          ${dite ? `<tr><td style="padding:6px 12px;font-weight:bold;">Dítě:</td><td style="padding:6px 12px;">${dite}</td></tr>` : ""}
          ${rocnik ? `<tr><td style="padding:6px 12px;font-weight:bold;">Ročník:</td><td style="padding:6px 12px;">${rocnik}</td></tr>` : ""}
          ${iv ? `<tr><td style="padding:6px 12px;font-weight:bold;">Individuální vzdělávání:</td><td style="padding:6px 12px;">${iv}</td></tr>` : ""}
        </table>
        ${zprava ? `<h3>Zpráva:</h3><p style="white-space:pre-wrap;">${zprava}</p>` : ""}
        <hr style="margin-top:20px;border:none;border-top:1px solid #ddd;">
        <p style="font-size:12px;color:#999;">Odesláno z formuláře na klubdetifort.cz</p>
      `,
    });

    // Send confirmation email to the parent
    await resend.emails.send({
      from: "Klub Fořt <noreply@klubdetifort.cz>",
      to: body.email,
      subject: "Děkujeme za váš zájem — Vzdělávací klub Farma Fořt",
      html: `
        <div style="font-family:sans-serif;max-width:560px;margin:0 auto;">
          <h2 style="color:#2d5a27;">Děkujeme, ${jmeno}!</h2>
          <p>Vaši zprávu jsme přijali a brzy se vám ozveme.</p>
          ${dite ? `<p>Těšíme se, že ${dite} by mohl/a být součástí našeho klubu!</p>` : ""}
          <p>Pokud máte zatím jakékoliv dotazy, neváhejte nám napsat na
            <a href="mailto:reditel@doucse.cz">reditel@doucse.cz</a> nebo zavolat na
            <a href="tel:+420775917363">775 917 363</a>.
          </p>
          <p>S pozdravem,<br><strong>Tým Vzdělávacího klubu Farma Fořt</strong></p>
          <hr style="margin-top:24px;border:none;border-top:1px solid #e5e5e5;">
          <p style="font-size:12px;color:#999;">Toto je automatické potvrzení z klubdetifort.cz</p>
        </div>
      `,
    });

    submissions.set(ip, Date.now());

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Interní chyba serveru." },
      { status: 500 }
    );
  }
}
