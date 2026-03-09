import type { RegexMatch } from './regexEvaluator';

export interface HighlightedSegment {
  text: string;
  isMatch: boolean;
  index?: number;
}

export const highlightMatches = (text: string, matches: RegexMatch[]): HighlightedSegment[] => {
  if (matches.length === 0) {
    return [{ text, isMatch: false }];
  }

  const segments: HighlightedSegment[] = [];
  let lastIndex = 0;

  matches.forEach((match, idx) => {
    if (match.index > lastIndex) {
      segments.push({
        text: text.substring(lastIndex, match.index),
        isMatch: false,
      });
    }

    segments.push({
      text: match.match,
      isMatch: true,
      index: idx,
    });

    lastIndex = match.index + match.match.length;
  });

  if (lastIndex < text.length) {
    segments.push({
      text: text.substring(lastIndex),
      isMatch: false,
    });
  }

  return segments;
};
