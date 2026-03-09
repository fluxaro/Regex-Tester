export interface RegexMatch {
  match: string;
  index: number;
  groups?: string[];
}

export interface RegexResult {
  matches: RegexMatch[];
  isValid: boolean;
  error?: string;
  totalMatches: number;
}

export const evaluateRegex = (pattern: string, text: string, flags: string): RegexResult => {
  try {
    if (!pattern) {
      return { matches: [], isValid: true, totalMatches: 0 };
    }

    const regex = new RegExp(pattern, flags);
    const matches: RegexMatch[] = [];
    
    if (flags.includes('g')) {
      let match;
      while ((match = regex.exec(text)) !== null) {
        matches.push({
          match: match[0],
          index: match.index,
          groups: match.slice(1),
        });
        if (match.index === regex.lastIndex) {
          regex.lastIndex++;
        }
      }
    } else {
      const match = regex.exec(text);
      if (match) {
        matches.push({
          match: match[0],
          index: match.index,
          groups: match.slice(1),
        });
      }
    }

    return {
      matches,
      isValid: true,
      totalMatches: matches.length,
    };
  } catch (error) {
    return {
      matches: [],
      isValid: false,
      error: error instanceof Error ? error.message : 'Invalid regex pattern',
      totalMatches: 0,
    };
  }
};
