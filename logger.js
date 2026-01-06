import { google } from "googleapis";
import path from "path";

// Path to your service account JSON key
const CREDENTIALS_PATH = path.join(
  process.cwd(),
  "model-service-account.json"
);

// Your Google Sheet ID and Sheet name
const SPREADSHEET_ID = process.env.GOOGLE_SHEET_ID; // e.g., '1aBcD...'
const SHEET_NAME = process.env.GOOGLE_SHEET_NAME || "Sheet1";

let sheetsClient;

function getSheetsClient() {
  if (sheetsClient) return sheetsClient;

  const auth = new google.auth.GoogleAuth({
    keyFile: CREDENTIALS_PATH,
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });

  sheetsClient = google.sheets({ version: "v4", auth });
  return sheetsClient;
}

export async function logToSheet(result) {
  const row = [
    result.filename,
    result.detection.openai,
    result.detection.gemini,
    result.latency.openai_ms,
    result.latency.gemini_ms,
  ];

  try {
    const sheets = getSheetsClient();

    await sheets.spreadsheets.values.append({
      spreadsheetId: SPREADSHEET_ID,
      range: `${SHEET_NAME}!A:E`, // matches 5 columns
      valueInputOption: "RAW",
      insertDataOption: "INSERT_ROWS",
      requestBody: {
        values: [row],
      },
    });

    console.log(`Logged results for ${result.filename}`);
  } catch (err) {
    console.error("Error logging to sheet:", err);
  }
}
