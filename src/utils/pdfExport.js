import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { generateCounselingReport } from '../logic/reportGenerator';

function addWrappedText(doc, text, x, y, maxWidth, lineHeight = 6) {
  const lines = doc.splitTextToSize(text, maxWidth);
  doc.text(lines, x, y);
  return y + lines.length * lineHeight;
}

function ensureRoom(doc, y, needed = 28) {
  if (y + needed > 280) {
    doc.addPage();
    return 22;
  }
  return y;
}

export function exportResultsPdf({ ranked, primary, secondary, chartCanvas }) {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const report = generateCounselingReport({ ranked, primary, secondary });
  const generatedAt = new Date().toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  doc.setFillColor(7, 26, 51);
  doc.rect(0, 0, 210, 32, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.text('CareerAnchor AI', 16, 17);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(`Professional Career Anchors Counseling Report | ${generatedAt}`, 16, 25);

  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.text('Career Anchor Profile', 16, 46);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.text(`Primary Anchor: ${primary.name}`, 16, 55);
  doc.text(`Secondary Anchor: ${secondary.name}`, 16, 62);
  doc.text(`Profile Theme: ${report.combinedTheme}`, 16, 69);

  autoTable(doc, {
    startY: 78,
    head: [['Anchor', 'Score', 'Strength']],
    body: ranked.map((anchor) => [anchor.name, `${anchor.score}/15`, `${anchor.percentage}%`]),
    theme: 'grid',
    headStyles: { fillColor: [16, 43, 89], textColor: [255, 255, 255] },
    styles: { fontSize: 8.5, cellPadding: 3 },
    alternateRowStyles: { fillColor: [248, 250, 252] }
  });

  let y = doc.lastAutoTable.finalY + 10;
  if (chartCanvas) {
    try {
      const image = chartCanvas.toDataURL('image/png', 1);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(12);
      doc.text('Radar Visualization', 16, y);
      doc.addImage(image, 'PNG', 48, y + 5, 110, 75);
      y += 90;
    } catch {
      y += 4;
    }
  }

  const sections = [
    ['Executive Summary', report.executiveSummary],
    ['Psychological Interpretation', report.interpretation],
    ['Counseling Position', report.counselingPosition],
    ['Strengths', primary.strengths.join(' - ')],
    ['Workplace Friction Points', primary.frictions.join(' - ')],
    ['Ideal Work Environments', primary.environments.join(' - ')],
    ['Recommended Career Paths', primary.paths.join(' - ')],
    ['Career Pivot Suggestions', primary.pivots.join(' - ')],
    ['Development Recommendation', primary.development]
  ];

  sections.forEach(([title, body]) => {
    y = ensureRoom(doc, y, 34);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.text(title, 16, y);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    y = addWrappedText(doc, body, 16, y + 7, 178, 5.2) + 5;
  });

  const pageCount = doc.internal.getNumberOfPages();
  for (let page = 1; page <= pageCount; page += 1) {
    doc.setPage(page);
    doc.setFontSize(8);
    doc.setTextColor(100, 116, 139);
    doc.text(`CareerAnchor AI | Page ${page} of ${pageCount}`, 16, 290);
  }

  doc.save('CareerAnchor-AI-Report.pdf');
}
