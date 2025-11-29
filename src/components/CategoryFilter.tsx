import { motion } from 'motion/react';
import { FileText, Image, Video, Mic, Code, Briefcase, GraduationCap, Grid } from 'lucide-react';

interface CategoryFilterProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

export function CategoryFilter({ selectedCategory, onCategoryChange }: CategoryFilterProps) {
  const categories = [
    { id: 'semua', label: 'Semua', icon: Grid },
    { id: 'teks', label: 'Teks', icon: FileText },
    { id: 'gambar', label: 'Gambar', icon: Image },
    { id: 'video', label: 'Video', icon: Video },
    { id: 'audio', label: 'Audio', icon: Mic },
    { id: 'coding', label: 'Coding', icon: Code },
    { id: 'produktivitas', label: 'Produktivitas', icon: Briefcase },
    { id: 'riset', label: 'Riset', icon: GraduationCap },
  ];

  return (
    <div className="bg-slate-900/50 backdrop-blur-md border-b border-slate-800 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="flex flex-wrap gap-3 justify-center">
          {categories.map((category, index) => {
            const Icon = category.icon;
            const isSelected = selectedCategory === category.id;
            
            return (
              <motion.button
                key={category.id}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onCategoryChange(category.id)}
                className={`
                  flex items-center gap-2 px-6 py-3 rounded-full transition-all duration-300
                  ${isSelected 
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg shadow-cyan-500/50' 
                    : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700/80 hover:text-white'
                  }
                `}
              >
                <Icon className="w-5 h-5" />
                <span>{category.label}</span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
