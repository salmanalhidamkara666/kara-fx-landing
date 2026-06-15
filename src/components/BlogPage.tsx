import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Calendar, Clock, ArrowRight, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { BLOG_POSTS } from '../data';
import { Article } from '../types';

export default function BlogPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [activeArticle, setActiveArticle] = useState<Article | null>(null);

  const postsPerPage = 10;

  // Filter posts based on search term & selected category
  const filteredPosts = BLOG_POSTS.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          post.content.toLowerCase().includes(searchTerm.toLowerCase());
                          
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  // Calculate pagination variables
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = filteredPosts.slice(indexOfFirstPost, indexOfLastPost);

  const categories = ['All', 'Market Structure', 'Risk Management', 'Trading Psychology'];

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4 }}
      className="pt-32 pb-24 max-w-7xl mx-auto px-4"
    >
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-primary text-xs uppercase font-mono font-bold tracking-widest bg-primary-soft px-4 py-2 rounded-full mb-4 inline-block">
          THE KNOWLEDGE POOL
        </span>
        <h1 className="text-4xl md:text-6xl font-bold mb-6">Advanced M5 Series</h1>
        <p className="text-text-secondary leading-relaxed font-light">
          Unlock 100 complete chapters on institutional footprint analysis, order flow mitigation, and pure probabilistic scalping structures.
        </p>
      </div>

      {/* Search and Filters Bar */}
      <div className="flex flex-col md:flex-row justify-between items-center bg-gray-50 border border-gray-100 p-4 rounded-[24px] mb-12 gap-4">
        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 w-full md:w-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                setCurrentPage(1); // reset to page 1 on filter
              }}
              className={`px-4 py-2 text-sm font-medium rounded-xl transition-all cursor-pointer ${
                selectedCategory === cat 
                  ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                  : 'bg-white text-text-secondary border border-gray-100 hover:bg-gray-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-80">
          <input
            type="text"
            placeholder="Cari artikel..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1); // reset to page 1 on search
            }}
            className="w-full bg-white border border-gray-200 py-3 pl-11 pr-4 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-text-primary"
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
        </div>
      </div>

      {/* Article Total Count */}
      <div className="flex justify-between items-center mb-6 px-2">
         <span className="text-sm font-mono text-gray-400">
           Displaying {indexOfFirstPost + 1} - {Math.min(indexOfLastPost, filteredPosts.length)} of {filteredPosts.length} posts
         </span>
         <span className="text-xs text-primary font-mono tracking-wider bg-primary-soft px-3 py-1 rounded-full font-bold">
           100 Chapters Complete
         </span>
      </div>

      {/* Grid of Articles */}
      {currentPosts.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {currentPosts.map((post, idx) => (
            <motion.article 
              key={post.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              onClick={() => setActiveArticle(post)}
              className="bg-white border border-gray-100 rounded-[24px] p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between cursor-pointer group hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono font-semibold text-primary uppercase bg-primary-soft px-3 py-1 rounded-full">
                    {post.category}
                  </span>
                  <span className="text-[11px] font-mono text-gray-400 font-semibold uppercase bg-gray-50 px-2.5 py-1 rounded-md">
                    CH {post.id}
                  </span>
                </div>
                
                <h3 className="text-xl font-bold text-text-primary mb-3 leading-snug group-hover:text-primary transition-colors">
                  {post.title}
                </h3>
                
                <p className="text-text-secondary text-sm font-light leading-relaxed mb-6 line-clamp-3">
                  {post.excerpt}
                </p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-50 text-xs font-mono text-gray-400">
                <span className="flex items-center">
                  <Calendar size={12} className="mr-1" />
                  {post.date}
                </span>
                <span className="flex items-center">
                  <Clock size={12} className="mr-1" />
                  {post.readingTime}
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      ) : (
        <div className="p-16 text-center border border-dashed border-gray-200 rounded-[24px] text-gray-400">
          Tidak ada artikel yang cocok dengan kata kunci atau filter Anda. Silakan cari topik lain.
        </div>
      )}

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center space-x-2 mt-16">
          <button
            onClick={() => handlePageChange(Math.max(currentPage - 1, 1))}
            disabled={currentPage === 1}
            className="p-2 border border-gray-100 rounded-xl hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <ChevronLeft size={20} />
          </button>
          
          {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
             // Logic to show clean paginator around current page
             let pageNum = currentPage;
             if (currentPage <= 3) {
               pageNum = i + 1;
             } else if (currentPage >= totalPages - 2) {
               pageNum = totalPages - 4 + i;
             } else {
               pageNum = currentPage - 2 + i;
             }
             if (pageNum < 1 || pageNum > totalPages) return null;
             
             return (
               <button
                 key={pageNum}
                 onClick={() => handlePageChange(pageNum)}
                 className={`w-10 h-10 font-mono text-sm font-bold rounded-xl transition-all cursor-pointer ${
                   currentPage === pageNum 
                     ? 'bg-primary text-white shadow-md shadow-primary/25' 
                     : 'border border-gray-100 text-text-secondary hover:bg-gray-50'
                 }`}
               >
                 {pageNum}
               </button>
             );
          })}

          <button
            onClick={() => handlePageChange(Math.min(currentPage + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="p-2 border border-gray-100 rounded-xl hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      )}

      {/* Article Read Modal / Drawer */}
      <AnimatePresence>
        {activeArticle && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveArticle(null)}
              className="absolute inset-0 bg-black"
            />
            
            {/* Modal Body */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="relative bg-white rounded-[32px] shadow-2xl p-8 md:p-12 max-w-3xl w-full max-h-[85vh] overflow-y-auto z-10 border border-gray-100"
            >
              <button 
                onClick={() => setActiveArticle(null)}
                className="absolute right-6 top-6 p-2 rounded-full hover:bg-gray-150 text-gray-400 hover:text-text-primary transition-colors cursor-pointer"
              >
                <X size={24} />
              </button>

              <div className="mb-6">
                <span className="text-xs font-mono font-bold text-primary uppercase bg-primary-soft px-3 py-1 rounded-full">
                  {activeArticle.category}
                </span>
                <span className="text-xs font-mono text-gray-400 ml-4">
                  Chapter {activeArticle.id}
                </span>
              </div>

              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-text-primary leading-tight">
                {activeArticle.title}
              </h2>

              <div className="flex items-center space-x-6 text-xs font-mono text-gray-400 mb-8 border-b border-gray-100 pb-6">
                <span>By Kara FX</span>
                <span className="flex items-center">
                  <Calendar size={12} className="mr-1" />
                  {activeArticle.date}
                </span>
                <span className="flex items-center">
                  <Clock size={12} className="mr-1" />
                  {activeArticle.readingTime}
                </span>
              </div>

              <div className="prose max-w-none text-text-secondary leading-relaxed font-light space-y-6">
                 {activeArticle.content.split('\n\n').map((paragraph, index) => (
                   <p key={index}>{paragraph}</p>
                 ))}
                 
                 <div className="mt-8 p-6 bg-gray-50 rounded-2xl border border-gray-100">
                    <h5 className="font-bold text-text-primary text-sm font-mono tracking-wide uppercase mb-2">PROBABILITY ADVISORY</h5>
                    <p className="text-xs text-gray-500 font-light leading-normal">
                      This chapter is an exact structural replication of the digital database exported for WordPress theme import mapping. All formulas adhere strictly to the London session liquidity rules.
                    </p>
                 </div>
              </div>

              <div className="mt-12 flex justify-end">
                <button
                  onClick={() => setActiveArticle(null)}
                  className="bg-primary text-white font-bold px-6 py-3 rounded-xl hover:bg-primary-dark transition-all shadow-md active:scale-95 cursor-pointer"
                >
                  Selesai Membaca
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
