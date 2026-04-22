import { CATEGORIES } from "../data/mockData";

export function exportToCSV(transactions) {
  const headers = ["Date", "Description", "Type", "Category", "Amount", "Note"];
  const rows = transactions.map((t) => {
    const cat = CATEGORIES.find((c) => c.id === t.category);
    return [
      t.date,
      `"${t.description}"`,
      t.type,
      cat ? cat.label : t.category,
      t.type === "income" ? t.amount : -t.amount,
      `"${t.note || ""}"`,
    ].join(",");
  });

  const csv = [headers.join(","), ...rows].join("\n");
  downloadFile(csv, `transactions_${new Date().toISOString().split("T")[0]}.csv`, "text/csv");
}

export function exportToJSON(transactions) {
  const json = JSON.stringify(transactions, null, 2);
  downloadFile(json, `transactions_${new Date().toISOString().split("T")[0]}.json`, "application/json");
}

function downloadFile(content, filename, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
