import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export async function downloadReportAsPdf(node, filename = 'disc-style-report.pdf') {
  // html2canvas defaults to capturing based on the window's current scroll
  // position. If the page was scrolled at all when this runs, that offset
  // silently shifts the capture and clips content at the left/top edge —
  // which is what was cutting the first character off every heading.
  // Resetting scroll and pinning the capture explicitly to the node's own
  // bounds avoids that entirely.
  const scrollX = window.scrollX;
  const scrollY = window.scrollY;
  window.scrollTo(0, 0);

  const canvas = await html2canvas(node, {
    scale: 2,
    backgroundColor: '#F6F4EE',
    useCORS: true,
    x: 0,
    y: 0,
    scrollX: 0,
    scrollY: 0,
    windowWidth: node.scrollWidth,
    windowHeight: node.scrollHeight,
  });

  window.scrollTo(scrollX, scrollY);

  const imgData = canvas.toDataURL('image/jpeg', 0.92);

  const pdf = new jsPDF({ unit: 'pt', format: 'a4' });
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();

  const imgWidth = pageWidth;
  const imgHeight = (canvas.height * imgWidth) / canvas.width;

  const paintPageBackground = () => {
    pdf.setFillColor(246, 244, 238); // matches --paper
    pdf.rect(0, 0, pageWidth, pageHeight, 'F');
  };

  let heightLeft = imgHeight;
  let position = 0;

  paintPageBackground();
  pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight);
  heightLeft -= pageHeight;

  while (heightLeft > 0) {
    position = heightLeft - imgHeight;
    pdf.addPage();
    paintPageBackground();
    pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;
  }

  pdf.save(filename);
}

