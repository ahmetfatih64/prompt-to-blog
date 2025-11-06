// İndirme ve dönüştürme yardımcıları - turndown ile HTML -> Markdown
export function htmlToMarkdown(html: string): string {
  // Dinamik import: SSR sırasında tarayıcı API'lerine erişim hatalarını önlemek için
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const TurndownModule = require('turndown');
  const TurndownService = TurndownModule?.default || TurndownModule;
  const turndownService = new TurndownService();
  return turndownService.turndown(html);
}

export function downloadFile(filename: string, content: string): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}



