import { useEffect } from 'react';

export function formatOrgLabel(orgName: string, orgShortMark?: string): string {
  const cleanName = orgName.trim();
  const cleanMark = orgShortMark?.trim();
  if (!cleanMark) return cleanName;
  if (cleanName.toLowerCase().includes(`(${cleanMark.toLowerCase()})`)) {
    return cleanName;
  }
  return `${cleanName} (${cleanMark})`;
}

export function usePageSeo(title: string, description: string): void {
  useEffect(() => {
    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', description);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', description);
    const twitterTitle = document.querySelector('meta[name="twitter:title"]');
    if (twitterTitle) twitterTitle.setAttribute('content', title);
    const twitterDesc = document.querySelector('meta[name="twitter:description"]');
    if (twitterDesc) twitterDesc.setAttribute('content', description);
  }, [title, description]);
}
