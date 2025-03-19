export function removeImages(text: string): string {
  // This regex pattern matches Markdown image syntax: ![alt text](url)
  const imagePattern = /!\[.*?\]\(.*?\)/g;
  
  // Remove all image markdown syntax from the text
  return text.replace(imagePattern, '').trim();
}
