import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import ExampleCard from '../components/ExampleCard';

interface Example {
  title: string;
  description: string;
  pattern: string;
  sampleText: string;
  category: string;
  flags: string;
}

const examples: Example[] = [
  {
    title: 'Email Validation',
    description: 'Match valid email addresses',
    pattern: '[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}',
    sampleText: 'Contact us at support@example.com or sales@company.org for more info.',
    category: 'Email',
    flags: 'g',
  },
  {
    title: 'URL Matcher',
    description: 'Extract URLs from text',
    pattern: 'https?://[^\\s]+',
    sampleText: 'Visit https://example.com or http://test.org for details.',
    category: 'URL',
    flags: 'g',
  },
  {
    title: 'Phone Numbers (US)',
    description: 'Match US phone numbers',
    pattern: '\\(?\\d{3}\\)?[-.\\s]?\\d{3}[-.\\s]?\\d{4}',
    sampleText: 'Call us at (555) 123-4567 or 555.987.6543',
    category: 'Phone',
    flags: 'g',
  },
  {
    title: 'Date Format (YYYY-MM-DD)',
    description: 'Match ISO date format',
    pattern: '\\d{4}-\\d{2}-\\d{2}',
    sampleText: 'The event is on 2024-12-25 and ends on 2024-12-31.',
    category: 'Date',
    flags: 'g',
  },
  {
    title: 'Hexadecimal Colors',
    description: 'Match hex color codes',
    pattern: '#[0-9A-Fa-f]{6}',
    sampleText: 'Primary: #00BFFF, Secondary: #FF4B4B, Background: #121212',
    category: 'Color',
    flags: 'g',
  },
  {
    title: 'IP Address',
    description: 'Match IPv4 addresses',
    pattern: '\\b(?:\\d{1,3}\\.){3}\\d{1,3}\\b',
    sampleText: 'Server IPs: 192.168.1.1, 10.0.0.1, 172.16.0.1',
    category: 'Network',
    flags: 'g',
  },
  {
    title: 'Credit Card',
    description: 'Match credit card numbers',
    pattern: '\\d{4}[\\s-]?\\d{4}[\\s-]?\\d{4}[\\s-]?\\d{4}',
    sampleText: 'Card: 1234-5678-9012-3456 or 1234 5678 9012 3456',
    category: 'Finance',
    flags: 'g',
  },
  {
    title: 'HTML Tags',
    description: 'Match HTML tags',
    pattern: '<[^>]+>',
    sampleText: '<div class="container"><p>Hello World</p></div>',
    category: 'HTML',
    flags: 'g',
  },
  {
    title: 'Username',
    description: 'Match valid usernames',
    pattern: '@[a-zA-Z0-9_]{3,15}',
    sampleText: 'Follow @john_doe and @jane_smith for updates!',
    category: 'Social',
    flags: 'g',
  },
];

const ExamplesPage = () => {
  const navigate = useNavigate();

  const handleExampleClick = (example: Example) => {
    localStorage.setItem('current_pattern', JSON.stringify(example.pattern));
    localStorage.setItem('current_text', JSON.stringify(example.sampleText));
    navigate('/');
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <h2 className="text-4xl font-bold text-white mb-2">Regex Examples</h2>
        <p className="text-gray-400">
          Click any example to load it into the tester
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {examples.map((example, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <ExampleCard
              {...example}
              onClick={() => handleExampleClick(example)}
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ExamplesPage;
