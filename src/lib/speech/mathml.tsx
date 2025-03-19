import { DOMParser } from 'xmldom';

// Define operator mappings for improved audio clarity
const OPERATOR_MAPPINGS: Record<string, string> = {
  '+': ' plus ',
  '-': ' minus ',
  '−': ' minus ',
  '×': ' times ',
  '÷': ' divided by ',
  '=': ' equals ',
  '<': ' less than ',
  ':': '',
  '>': ' greater than ',
  '≤': ' less than or equal to ',
  '≥': ' greater than or equal to ',
  '∑': ' sum of ',
  '∫': ' integral of ',
  '(': ' open parenthesis ',
  ')': ' close parenthesis ',
  '±': ' plus-minus ',
  '≈': ' approximately equals ',
  '≠': ' not equal to ',
  '∏': ' product of ',
  '√': ' square root of ',
  '⁺': ' plus ',
  '⁻': ' minus ',
  '⁼': ' equals ',
  'π': ' pi ',
  '∞': ' infinity ',
  '∂': ' partial derivative of ',
  '∇': ' nabla ',
  '∈': ' element of ',
  '∉': ' not an element of ',
  '∪': ' union ',
  '∩': ' intersection ',
  '⊂': ' subset of ',
  '⊃': ' superset of ',
  '⊆': ' subset or equal to ',
  '⊇': ' superset or equal to ',
  '∧': ' logical and ',
  '∨': ' logical or ',
  '¬': ' not ',
  '∀': ' for all ',
  '∃': ' there exists ',
  '∅': ' empty set ',
  'ℕ': ' natural numbers ',
  'ℤ': ' integers ',
  'ℚ': ' rational numbers ',
  'ℝ': ' real numbers ',
  'ℂ': ' complex numbers ',
};

type ElementHandler = (element: Element) => string;

interface ElementHandlers {
  [key: string]: ElementHandler;
}

class MathMLConverter {
  private element_handlers: ElementHandlers;
  private debug: boolean = false;

  constructor() {
    this.element_handlers = {
      'mi': this._handle_identifier.bind(this),
      'mn': this._handle_number.bind(this),
      'mo': this._handle_operator.bind(this),
      'mfrac': this._handle_fraction.bind(this),
      'msqrt': this._handle_sqrt.bind(this),
      'mroot': this._handle_root.bind(this),
      'msup': this._handle_superscript.bind(this),
      'msub': this._handle_subscript.bind(this),
      'mrow': this._handle_row.bind(this),
    };
  }

  // Optional debug logging
  private _log_element(element: Element, depth: number = 0): void {
    if (this.debug) {
      const indent = '  '.repeat(depth);
      console.log(`${indent}Processing ${element.tagName}`);
      console.log(`${indent}Text content: ${element.textContent}`);
      console.log(`${indent}Children: ${element.childNodes.length}`);
    }
  }

  // Process text nodes and element nodes
  private _process_node(node: Node): string {
    if (node.nodeType === 1) {
      return this._process_element(node as Element);
    } else if (node.nodeType === 3) {
      const text = node.nodeValue || '';
      return text;
    }
    return '';
  }

  // Process an element by tag handler or by processing its children
  private _process_element(element: Element): string {
    try {
      const tag = element.tagName.toLowerCase();
      const handler = this.element_handlers[tag];
      if (handler) {
        return handler(element);
      }
      return Array.from(element.childNodes)
        .map(child => this._process_node(child))
        .join(' ');
    } catch (error) {
      console.error(`Error processing element ${element.tagName}:`, error);
      return '';
    }
  }

  private _handle_identifier(element: Element): string {
    const text = element.textContent || '';
    return OPERATOR_MAPPINGS[text] || text;
  }

  private _handle_number(element: Element): string {
    return element.textContent || '';
  }

  private _handle_operator(element: Element): string {
    const operator = element.textContent || '';
    return OPERATOR_MAPPINGS[operator] || operator;
  }

  // Improved row handler that gathers tokens and merges adjacent ones when needed.
  private _handle_row(element: Element): string {
    const tokens = Array.from(element.childNodes)
      .map(child => this._process_node(child))
      .filter(token => token !== '');
    return this._joinTokens(tokens);
  }

  // Helper to merge tokens for implicit multiplication (e.g., merging "2" and "x cubed" to "2x cubed")
  private _joinTokens(tokens: string[]): string {
    const merged: string[] = [];
    for (const token of tokens) {
      if (merged.length > 0) {
        const lastToken = merged[merged.length - 1];
        // If last token ends with a digit and current token starts with a letter,
        // join them without a space.
        if (/[\d]$/.test(lastToken.trim()) && /^[a-zA-Z]/.test(token.trim())) {
          merged[merged.length - 1] = lastToken.trimEnd() + token;
          continue;
        }
      }
      merged.push(token);
    }
    return merged.join(' ');
  }

  private _handle_fraction(element: Element): string {
    const children = Array.from(element.childNodes)
      .filter(node => node.nodeType === 1) as Element[];
    if (children.length >= 2) {
      const numerator = this._process_element(children[0]);
      const denominator = this._process_element(children[1]);
      return `the fraction of ${numerator} over ${denominator}`;
    }
    return '';
  }

  private _handle_sqrt(element: Element): string {
    const children = Array.from(element.childNodes)
      .filter(node => node.nodeType === 1) as Element[];
    if (children.length > 0) {
      const content = this._process_element(children[0]);
      return `the square root of ${content}`;
    }
    return '';
  }

  private _handle_root(element: Element): string {
    const children = Array.from(element.childNodes)
      .filter(node => node.nodeType === 1) as Element[];
    if (children.length >= 2) {
      const base = this._process_element(children[0]);
      const index = this._process_element(children[1]);
      return `the ${index} root of ${base}`;
    }
    return '';
  }

  // Refined superscript handling: returns phrases like "cubed" or "to the power of" as needed.
  private _handle_superscript(element: Element): string {
    const children = Array.from(element.childNodes)
      .filter(node => node.nodeType === 1) as Element[];
    if (children.length >= 2) {
      const base = this._process_element(children[0]);
      const exponent = this._process_element(children[1]);
      if (exponent === "2") {
        return `${base} squared`;
      } else if (exponent === "3") {
        return `${base} cubed`;
      } else {
        return `${base} to the power of ${exponent}`;
      }
    }
    return '';
  }

  private _handle_subscript(element: Element): string {
    const children = Array.from(element.childNodes)
      .filter(node => node.nodeType === 1) as Element[];
    if (children.length >= 2) {
      const base = this._process_element(children[0]);
      const subscript = this._process_element(children[1]);
      return `${base} subscript ${subscript}`;
    }
    return '';
  }

  // Convert escaped dollar signs to regular dollar signs
  private _convert_dollars(text: string): string {
    // Replace escaped dollar signs first
    let converted = text.replace(/\\\$/g, '$');
    
    // Replace all dollar signs, including multiple occurrences
    converted = converted.replace(/\$/g, ' dollar ');
    
    return converted;
  }

  // Convert a MathML block into audio-friendly speech text.
  public convert_mathml_block(mathml: string): string {
    try {
      mathml = mathml.replace(/\s+/g, ' ').trim();
      const parser = new DOMParser();
      const doc = parser.parseFromString(mathml, 'application/xml');
      const root = doc.documentElement;
      const speechText = this._process_element(root);
      return speechText.replace(/\s+/g, ' ').trim();
    } catch (e) {
      throw new Error(`Error converting to speech: ${e instanceof Error ? e.message : String(e)}`);
    }
  }
  
  // Finds MathML blocks within a string and returns an array of [context, mathml] pairs.
  public find_all_mathml(text: string): [string, string][] {
    const result: [string, string][] = [];
    const sanitizedText = text; // Preserve newlines
    const regex = /([\s\S]*?)(<math[\s\S]*?<\/math>)/g;
    
    let match;
    let lastIndex = 0;
    
    while ((match = regex.exec(sanitizedText)) !== null) {
      const context = match[1]; // Do not trim so newlines are preserved
      const mathml = match[2];
      if (mathml.startsWith('<math')) {
        result.push([context, mathml]);
      }
      lastIndex = regex.lastIndex;
    }
    
    if (lastIndex < sanitizedText.length) {
      const endingText = sanitizedText.substring(lastIndex);
      if (endingText) {
        result.push([endingText, '']);
      }
    }
    
    return result;
  }
  
  // Basic Markdown-to-text conversion for non-math text.
  public convert_md_to_text(md: string): string {
    return md
      .replace(/#+\s+(.*?)\n/g, '$1\n')
      .replace(/\*\*(.*?)\*\*/g, '$1')
      .replace(/\*(.*?)\*/g, '$1')
      .replace(/\[(.*?)\]\(.*?\)/g, '$1');
    // Removed .trim() to preserve newline characters
  }

  // Remove extra spaces within each line while preserving newlines.
  private _normalize_whitespace(text: string): string {
    return text
      .split('\n')
      .map(line => line.replace(/\s+/g, ' ').trim())
      .join('\n');
  }

  // Convert full text (with embedded MathML blocks) into a fully audio-friendly string.
  public convert_to_speech(text: string): string {
    try {
      // Convert escaped dollar signs first
      text = this._convert_dollars(text);
      
      const mathBlocks = this.find_all_mathml(text);
      const results: string[] = [];
      for (const [label, mathml] of mathBlocks) {
        const cleanLabel = this.convert_md_to_text(label);
        const speechText = mathml ? this.convert_mathml_block(mathml) : "";
        results.push(`${cleanLabel}${speechText}`);
      }
      const finalText = results.join('');
      return this._normalize_whitespace(finalText);
    } catch (e) {
      throw new Error(`Error processing text: ${e instanceof Error ? e.message : String(e)}`);
    }
  }
}

export default MathMLConverter;
