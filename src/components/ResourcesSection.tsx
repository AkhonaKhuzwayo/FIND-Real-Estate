import { motion } from 'motion/react';
import { blogPosts } from '../data/listings';
import { BookOpen, Calendar, Clock } from 'lucide-react';

export default function ResourcesSection() {
  return (
    <section
      id="resources"
      className="bg-art-bg py-20 md:py-28 text-art-ink relative border-b border-art-line"
    >
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-art-line pb-8">
          <div className="max-w-xl text-left">
            <p className="font-mono text-xs uppercase tracking-widest text-art-accent font-semibold mb-2">Bespoke Publications</p>
            <h3 className="font-serif font-light text-3xl md:text-4xl text-art-ink">
              Market <span className="text-art-accent font-bold font-serif italic">Intelligence</span> & Curation
            </h3>
          </div>
          <p className="text-art-muted text-xs max-w-sm font-sans font-light mt-4 md:mt-0 text-left leading-relaxed">
            Insights, financial advisory, and architectural studies compiled by FIND principal consultants.
          </p>
        </div>

        {/* Blog Cards Grid */}
        <div id="blog-posts-grid" className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogPosts.map((post, idx) => (
            <motion.article
              id={post.id}
              key={post.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group bg-white border border-art-line hover:border-art-accent rounded-none overflow-hidden shadow-[10px_10px_0px_rgba(26,26,26,0.06)] hover:shadow-[14px_14px_0px_var(--color-art-accent)] hover:bg-white transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Image layout container */}
                <div className="relative aspect-[16/10] overflow-hidden bg-neutral-900 border-b border-art-line">
                  <div className="absolute inset-0 bg-black/10 z-10 group-hover:bg-transparent transition-colors" />
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transform scale-100 transition-transform duration-[3s] group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 z-20">
                    <span className="bg-white/95 border border-art-line text-[9px] font-mono uppercase text-art-ink px-2.5 py-1 rounded-none font-bold">
                      {post.category}
                    </span>
                  </div>
                </div>

                {/* Info summary content */}
                <div className="p-6 text-left">
                  <div className="flex items-center space-x-4 text-[9px] font-mono text-art-accent font-bold mb-3 uppercase">
                    <span className="flex items-center space-x-1">
                      <Calendar className="w-3 h-3" />
                      <span>{post.date}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Clock className="w-3 h-3" />
                      <span>{post.readTime}</span>
                    </span>
                  </div>

                  <h4 className="font-serif font-black italic text-lg text-art-ink mb-3 group-hover:text-art-accent transition-colors leading-snug">
                    {post.title}
                  </h4>

                  <p className="font-sans font-light text-art-muted text-xs leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              {/* Action details footer */}
              <div className="p-6 pt-0 flex justify-start">
                <button
                  id={`read-article-${post.id}`}
                  className="flex items-center space-x-1.5 text-xs font-serif font-black italic uppercase text-art-ink group-hover:text-art-accent transition-colors cursor-pointer"
                  onClick={() => alert(`"${post.title}" is a premium curated publication available in full print or client portal.`)}
                >
                  <BookOpen className="w-3.5 h-3.5 text-art-accent" />
                  <span>Access article</span>
                </button>
              </div>

            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
