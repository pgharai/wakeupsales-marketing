import type { Metadata } from "next";
import { FeaturePage } from "@/components/feature-page";
import { pageAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageAlternates("/features/csv-export/"),
  title: "CSV export",
  description: "Export your deals to a CSV file from Wakeupsales at any time. Your data stays yours, so you can open it in a spreadsheet or move it to another tool.",
};

function CsvMock() {
  const rows = [
    ["Deal", "Company", "Stage", "Status", "Value", "Created"],
    ["Brand refresh", "Studio Ruiz", "Proposal", "open", "1200.00", "2026-10-02"],
    ["Website build", "Harbor Co", "Won", "won", "4800.00", "2026-09-18"],
    ["Contact form", "", "Lead", "open", "300.00", "2026-11-29"],
  ];
  return (
    <div className="overflow-x-auto rounded-3xl border border-line bg-card p-5 shadow-[0_24px_60px_rgba(0,0,0,.08)]">
      <table className="w-full min-w-[480px] text-left text-xs">
        <tbody>
          {rows.map((r, i) => (
            <tr key={r.join("|")} className={`border-b border-line last:border-0 ${i === 0 ? "font-semibold text-ink" : "text-ink/80"}`}>
              {r.map((c) => (
                <td key={c} className="px-3 py-3">{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="px-1 pt-4 text-xs text-ink/55">Sample rows. The export includes every deal you have.</p>
    </div>
  );
}

export default function CsvExportPage() {
  return (
    <FeaturePage
      eyebrow="Data"
      title="Take your deals with you as a file"
      intro="Export every deal to a CSV file. It opens in Excel, Google Sheets or Numbers, so your records are never locked in one tool."
      visual={<CsvMock />}
      ctaLabel="Start with Solo"
      closing={{
        title: "Keep a copy of your pipeline",
        body: "CSV export is on Solo and Pro. Start on Solo when you want the export and unlimited deals.",
      }}
      blocks={[
        {
          title: "Every deal, one file",
          body: "Each row is one deal, with its company, contact, email, phone, stage, status, value and the dates it was created and last moved. Use it for a backup, a year-end report or a handover.",
        },
        {
          title: "Opens anywhere",
          body: "CSV is plain text with commas between values. Any spreadsheet program can open it without a converter.",
        },
        {
          title: "Your data stays yours",
          body: "Export before you cancel and you keep a copy of your pipeline. The export is available on the Solo and Pro plans.",
        },
      ]}
      steps={[
        { title: "Open Settings", body: "The export is in the Export section of the settings page." },
        { title: "Download the file", body: "Click Download deals CSV. The file saves to your computer." },
        { title: "Open it in a sheet", body: "Open the file in Excel, Google Sheets or Numbers and sort or chart it as you like." },
      ]}
      plan="CSV export is on the Solo and Pro plans. The Free plan has manual entry and the board, and you can still see every deal in the app."
    />
  );
}
