/** "Page 21" or "Pages 16–17". */
export const pagesLabel = (pages: string) => `Page${/^\d+$/.test(pages) ? "" : "s"} ${pages}`;
