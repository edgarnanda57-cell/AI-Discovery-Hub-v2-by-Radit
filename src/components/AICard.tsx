import { motion } from 'motion/react';
import { CheckCircle2, Zap } from 'lucide-react';
import { Badge } from './ui/badge';

interface AICardProps {
  name: string;
  description: string;
  category: string;
  features: string[];
  pricing: string;
  url: string;
  isPremium?: boolean;
  index: number;
}

export function AICard({ name, description, category, features, pricing, url, isPremium, index }: AICardProps) {
  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="group relative bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl overflow-hidden border border-slate-700/50 hover:border-cyan-500/50 transition-all duration-300 shadow-xl hover:shadow-cyan-500/20 block no-underline"
    >
      {/* Glowing effect on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 via-blue-500/0 to-purple-500/0 group-hover:from-cyan-500/10 group-hover:via-blue-500/10 group-hover:to-purple-500/10 transition-all duration-500" />
      
      <div className="relative p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <h3 className="text-white">{name}</h3>
              {isPremium && (
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Zap className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                </motion.div>
              )}
            </div>
            <Badge variant="secondary" className="bg-cyan-500/20 text-cyan-300 border-cyan-500/30">
              {category}
            </Badge>
          </div>
        </div>

        {/* Description */}
        <p className="text-slate-400 mb-4">{description}</p>

        {/* Features */}
        <div className="space-y-2 mb-4">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 + idx * 0.1 }}
              className="flex items-start gap-2"
            >
              <CheckCircle2 className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
              <span className="text-slate-300">{feature}</span>
            </motion.div>
          ))}
        </div>

        {/* Pricing */}
        <div className="pt-4 border-t border-slate-700/50">
          <span className="text-cyan-400">{pricing}</span>
        </div>
      </div>
    </motion.a>
  );
}
