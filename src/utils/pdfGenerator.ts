import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import type { AnalysisResult, CandidateInfo, SubjectResult } from "@/types";

/** Mask an index number: keep first 5 chars, mask the rest. e.g. 12345**** */
export function maskIndex(index: string): string {
  const clean = index.trim();
  if (clean.length <= 5) return clean.replace(/.(?=.{1})/g, "*") || "*****";
  return clean.slice(0, 5) + "*".repeat(Math.max(4, clean.length - 5));
}

/**
 * generateCandidatePDF — builds the unofficial, candidate-generated A4 report.
 * Returns the jsPDF document; callers may preview (datauristring) or save it.
 */
export function generateCandidatePDF(
  candidate: CandidateInfo,
  subjects: SubjectResult[],
  analysis: AnalysisResult
): jsPDF {
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();

  // ---- Watermark ----
  doc.saveGraphicsState();
  doc.setGState(new (doc as any).GState({ opacity: 0.08 }));
  doc.setFont("helvetica", "bold");
  doc.setFontSize(46);
  doc.setTextColor(60, 60, 120);
  doc.text("UNOFFICIAL PDF REPORT", pageW / 2, pageH / 2, {
    align: "center",
    angle: 35,
  });
  doc.restoreGraphicsState();

  // ---- Header band ----
  doc.setFillColor(35, 32, 84);
  doc.rect(0, 0, pageW, 30, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.text("OLSync Nova", 14, 13);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text("Sri Lanka G.C.E. O/L Result Report (Candidate-Generated)", 14, 21);
  doc.setFontSize(8);
  doc.text("UNOFFICIAL", pageW - 14, 13, { align: "right" });

  // ---- Candidate details ----
  doc.setTextColor(30, 30, 30);
  doc.setFontSize(11);
  const details: Array<[string, string]> = [
    ["Candidate Name", candidate.name || "—"],
    ["Index Number", maskIndex(candidate.indexNumber || "")],
    ["School", candidate.school || "—"],
    ["District", candidate.district || "—"],
    ["Examination", candidate.examination],
    ["Year", candidate.year],
  ];
  let y = 40;
  details.forEach(([k, v]) => {
    doc.setFont("helvetica", "bold");
    doc.text(`${k}:`, 14, y);
    doc.setFont("helvetica", "normal");
    doc.text(v, 60, y);
    y += 7;
  });

  // ---- Subject table ----
  autoTable(doc, {
    startY: y + 3,
    head: [["#", "Subject", "Grade"]],
    body: subjects.map((s, i) => [String(i + 1), s.label, s.grade || "—"]),
    theme: "grid",
    headStyles: { fillColor: [79, 70, 229], fontSize: 10 },
    styles: { fontSize: 10, cellPadding: 2.5 },
    columnStyles: { 0: { cellWidth: 12 }, 2: { cellWidth: 24, halign: "center" } },
    margin: { left: 14, right: 14 },
  });

  const afterTable: number = (doc as any).lastAutoTable.finalY + 10;

  // ---- Grade summary ----
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text("Grade Summary", 14, afterTable);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  const s = analysis.summary;
  doc.text(
    `A: ${s.A}    B: ${s.B}    C: ${s.C}    S: ${s.S}    W: ${s.W}    Absent: ${s.Absent}`,
    14,
    afterTable + 7
  );

  // ---- Analysis ----
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text("Result Analysis", 14, afterTable + 18);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  let ay = afterTable + 25;
  doc.text(`Overall: ${analysis.verdictLabel}`, 14, ay);
  ay += 6;
  if (analysis.bestSubjects.length) {
    doc.text(
      doc.splitTextToSize(`Best subjects: ${analysis.bestSubjects.join(", ")}`, pageW - 28),
      14,
      ay
    );
    ay += 6 + 4 * Math.floor(analysis.bestSubjects.join(", ").length / 90);
  }
  if (analysis.improveSubjects.length) {
    doc.text(
      doc.splitTextToSize(
        `Subjects to improve: ${analysis.improveSubjects.join(", ")}`,
        pageW - 28
      ),
      14,
      ay
    );
    ay += 6;
  }
  for (const line of analysis.feedback) {
    const wrapped = doc.splitTextToSize(`• ${line}`, pageW - 28);
    doc.text(wrapped, 14, ay);
    ay += 5 * wrapped.length + 1;
  }

  // ---- Footer / source note ----
  doc.setDrawColor(180, 180, 200);
  doc.line(14, pageH - 26, pageW - 14, pageH - 26);
  doc.setFontSize(8.5);
  doc.setTextColor(80, 80, 100);
  doc.text(
    doc.splitTextToSize(
      "This is a candidate-generated report. Verify official results through the Department of Examinations Sri Lanka.",
      pageW - 28
    ),
    14,
    pageH - 21
  );
  doc.text(`Generated: ${new Date().toLocaleString()}`, 14, pageH - 11);
  doc.text("OLSync Nova — Unofficial PDF Report", pageW - 14, pageH - 11, {
    align: "right",
  });

  return doc;
}
