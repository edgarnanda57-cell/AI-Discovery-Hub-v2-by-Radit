import { motion } from 'motion/react';
import { Calendar, User, ArrowRight, TrendingUp } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface Article {
  title: string;
  excerpt: string;
  image: string;
  author: string;
  date: string;
  category: string;
  trending?: boolean;
  url: string;
}

export function FeaturedArticles() {
  const articles: Article[] = [
    {
      title: 'Revolusi AI di 2025: Platform Yang Mengubah Dunia Kerja',
      excerpt: 'Bagaimana kecerdasan buatan mengubah cara kita bekerja, berkreasi, dan berinovasi di era digital.',
      image: 'https://images.unsplash.com/photo-1697577418970-95d99b5a55cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpZmljaWFsJTIwaW50ZWxsaWdlbmNlJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NjE1MzEyOTB8MA&ixlib=rb-4.1.0&q=80&w=1080',
      author: 'Sarah Johnson',
      date: '27 Oktober 2025',
      category: 'Trending',
      trending: true,
  url: 'https://www.weforum.org/stories/?topics=739%2C603%2C612',
    },
    {
      title: 'Neural Networks: Memahami Otak Artificial Intelligence',
      excerpt: 'Panduan lengkap untuk memahami cara kerja neural networks dan aplikasinya dalam kehidupan sehari-hari.',
      image: 'https://images.unsplash.com/photo-1717501219263-9aa2d6a768d0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXVyYWwlMjBuZXR3b3JrJTIwYWl8ZW58MXx8fHwxNzYxNTY5NDk2fDA&ixlib=rb-4.1.0&q=80&w=1080',
      author: 'Michael Chen',
      date: '25 Oktober 2025',
      category: 'Tutorial',
  url: 'https://www.tensorflow.org/neural_structured_learning',
    },
    {
      title: 'Masa Depan Teknologi: AI untuk Semua Orang',
      excerpt: 'Eksplorasi bagaimana AI menjadi semakin accessible dan mengubah berbagai industri di seluruh dunia.',
      image: 'https://images.unsplash.com/photo-1672581437674-3186b17b405a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdXR1cmlzdGljJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NjE1MzI5ODV8MA&ixlib=rb-4.1.0&q=80&w=1080',
      author: 'Dr. Emily Wang',
      date: '23 Oktober 2025',
      category: 'Insight',
  url: 'https://www.ibm.com/artificial-intelligence',
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h2 className="text-white mb-2">Artikel Unggulan</h2>
        <p className="text-slate-400">Berita dan insights terkini tentang dunia AI</p>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {articles.map((article, index) => (
          <motion.a
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            key={index}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -8 }}
            className="group relative bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 hover:border-cyan-500/50 transition-all duration-300 shadow-xl hover:shadow-cyan-500/20 cursor-pointer block no-underline"
          >
            {/* Image */}
            <div className="relative h-48 overflow-hidden">
              <ImageWithFallback
                src={article.image}
                alt={article.title}
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent" />
              
              {article.trending && (
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full flex items-center gap-1"
                >
                  <TrendingUp className="w-4 h-4" />
                  <span>Trending</span>
                </motion.div>
              )}
            </div>

            {/* Content */}
            <div className="p-6">
              <div className="flex items-center gap-2 mb-3">
                <span className="px-3 py-1 bg-cyan-500/20 text-cyan-300 rounded-full">
                  {article.category}
                </span>
              </div>

              <h3 className="text-white mb-3 group-hover:text-cyan-400 transition-colors">
                {article.title}
              </h3>

              <p className="text-slate-400 mb-4">{article.excerpt}</p>

              <div className="flex items-center justify-between text-slate-500">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1">
                    <User className="w-4 h-4" />
                    <span>{article.author}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span>{article.date}</span>
                  </div>
                </div>
                
                <motion.div
                  whileHover={{ x: 5 }}
                  className="text-cyan-400"
                >
                  <ArrowRight className="w-5 h-5" />
                </motion.div>
              </div>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
