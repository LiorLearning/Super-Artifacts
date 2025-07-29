export function addSentencePauses(text: string): string {
  // Add longer pauses after sentence-ending punctuation
  // ElevenLabs interprets multiple periods/commas as longer pauses
  
  // Add pauses after periods, exclamation marks, and question marks
  text = text.replace(/([.!?])\s+/g, '$1... ');
  
  // Add shorter pauses after commas and semicolons for better flow
  text = text.replace(/([,;])\s+/g, '$1.. ');
  
  // Add pauses after colons
  text = text.replace(/(:)\s+/g, '$1.. ');
  
  // Clean up any excessive periods (more than 4 in a row)
  text = text.replace(/\.{5,}/g, '....');
  
  return text;
} 