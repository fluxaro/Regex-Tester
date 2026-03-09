import { FaHeart } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-white/5 backdrop-blur-lg border-t border-white/10 mt-auto">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-center gap-2 text-gray-400 text-sm">
          <span>Built with</span>
          <FaHeart className="w-4 h-4 text-error fill-error" />
          <span>using React + TypeScript + TailwindCSS</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
