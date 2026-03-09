import { motion } from 'framer-motion';
import { FaCheckCircle, FaCopy } from 'react-icons/fa';
import { highlightMatches } from '../utils/highlightMatches';
import type { RegexMatch } from '../utils/regexEvaluator';
import { copyToClipboard } from '../utils/clipboard';

interface MatchResultsProps {
  text: string;
  matches: RegexMatch[];
  onCopy: () => void;
}

const MatchResults = ({ text, matches, onCopy }: MatchResultsProps) => {
  const segments = highlightMatches(text, matches);

  const handleCopyMatches = async () => {
    const matchText = matches.map(m => m.match).join('\n');
    const success = await copyToClipboard(matchText);
    if (success) onCopy();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="bg-white/10 backdrop-blur-lg rounded-xl border border-white/20 p-6 shadow-lg"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <FaCheckCircle className="w-5 h-5 text-accent" />
          <label className="text-sm font-semibold text-gray-200">
            Results ({matches.length} {matches.length === 1 ? 'match' : 'matches'})
          </label>
        </div>
        
        {matches.length > 0 && (
          <button
            onClick={handleCopyMatches}
            className="flex items-center gap-2 px-3 py-1.5 bg-accent/20 hover:bg-accent/30 border border-accent/30 rounded-lg text-accent text-sm transition-all"
          >
            <FaCopy className="w-4 h-4" />
            Copy Matches
          </button>
        )}
      </div>

      <div className="bg-black/30 border border-white/10 rounded-lg p-4 min-h-[200px] max-h-[400px] overflow-auto">
        {text ? (
          <pre className="font-mono text-sm whitespace-pre-wrap break-words">
            {segments.map((segment, idx) => (
              <span
                key={idx}
                className={
                  segment.isMatch
                    ? 'bg-accent/30 text-accent border-b-2 border-accent'
                    : 'text-gray-300'
                }
              >
                {segment.text}
              </span>
            ))}
          </pre>
        ) : (
          <p className="text-gray-500 text-center py-8">No text to display</p>
        )}
      </div>

      {matches.length > 0 && (
        <div className="mt-4 space-y-2">
          <p className="text-xs text-gray-400 font-semibold">Match Details:</p>
          <div className="space-y-1 max-h-32 overflow-auto">
            {matches.slice(0, 10).map((match, idx) => (
              <div
                key={idx}
                className="text-xs bg-black/20 rounded px-3 py-2 border border-white/5"
              >
                <span className="text-gray-400">Match {idx + 1}:</span>{' '}
                <span className="text-accent font-mono">{match.match}</span>{' '}
                <span className="text-gray-500">at index {match.index}</span>
              </div>
            ))}
            {matches.length > 10 && (
              <p className="text-xs text-gray-500 text-center py-2">
                ... and {matches.length - 10} more
              </p>
            )}
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default MatchResults;
