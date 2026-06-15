import { BLOG_POSTS } from '../data';
import { motion } from 'framer-motion';
import { Clock, Tag, ChevronRight } from 'lucide-react';

export default function BlogPreview() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Educational Authority</h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            Forex is about probability and psychology, not guessing. Explore articles designed to transform your mindset into a systematic executor.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-video rounded-premium overflow-hidden mb-6 bg-gray-100">
                <div className="absolute inset-0 bg-primary opacity-0 group-hover:opacity-10 transition-opacity" />
                <div className="absolute top-4 left-4 z-10">
                  <span className="bg-white/90 backdrop-blur px-3 py-1 rounded-lg text-xs font-bold text-primary shadow-sm uppercase tracking-wider flex items-center">
                    <Tag size={12} className="mr-1" />
                    {post.category}
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center space-x-3 text-xs text-text-secondary font-medium">
                  <span className="flex items-center"><Clock size={14} className="mr-1" /> {post.readingTime} read</span>
                  <span>•</span>
                  <span>{post.date}</span>
                </div>
                <h3 className="text-xl font-bold leading-tight group-hover:text-primary transition-colors">
                  {post.title}
                </h3>
                <p className="text-text-secondary line-clamp-2 leading-relaxed">
                  {post.excerpt}
                </p>
                <div className="pt-2 flex items-center text-primary font-bold text-sm">
                  <span>Read Full Article</span>
                  <ChevronRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
