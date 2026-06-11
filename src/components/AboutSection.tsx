import { motion } from 'motion/react';
import { ArrowDown } from 'lucide-react';

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative bg-art-bg text-art-ink py-24 md:py-32 overflow-hidden border-t border-art-line"
    >
      {/* Immersive Parallax Clouds Visual Backdrop Block with custom Artistic multiply style */}
      <div className="absolute inset-0 z-0 opacity-15 pointer-events-none mix-blend-multiply">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat w-full h-full grayscale"
          style={{ 
            backgroundImage: `url('https://images.unsplash.com/photo-1444080748697-a337945d8126?q=80&w=1600')` 
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#F4F1EE] via-transparent to-[#F4F1EE]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Parallax FIND floating overlay title */}
        <div className="text-center mb-16 md:mb-24 relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 0.15, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.5 }}
            className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2"
          >
            <h2 className="font-serif font-black text-7xl sm:text-9xl md:text-[14rem] tracking-[0.1em] text-art-accent uppercase select-none">
              FIND
            </h2>
          </motion.div>
          <div className="relative pt-6 md:pt-12">
            <p className="font-mono text-xs uppercase tracking-widest text-art-accent font-semibold mb-2">Exclusively Purposed</p>
            <h3 className="font-serif italic font-bold text-2xl md:text-3xl text-art-ink">Real Estate Redefined</h3>
          </div>
        </div>

        {/* Editorial Text Statement */}
        <div id="about-content" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mt-20">
          <div className="lg:col-span-4 text-left border-l-2 border-art-accent pl-6 md:pl-8">
            <p className="font-mono text-art-accent text-xs uppercase tracking-widest font-semibold mb-2">The Philosophy</p>
            <h4 className="font-serif italic font-medium text-2xl md:text-3xl text-art-ink tracking-tight leading-snug">
              This isn't just about real estate.
            </h4>
          </div>

          <div className="lg:col-span-8 text-left">
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="font-serif font-light text-art-ink text-lg md:text-2xl leading-relaxed mb-6"
            >
              Your life is changing. Your goals are shifting. Don’t just find a place—find what’s next. We believe in providing physical assets that act as conduits for <span className="font-serif italic text-art-accent font-semibold">self-expression</span> and generational wealth.
            </motion.p>
            
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-sans font-light text-art-muted text-sm md:text-lg leading-relaxed"
            >
              Move forward with an uncompromised sense of clarity, confidence, and trust. Our expert consultants unite award-winning architectural curation with pristine transactional advisory. With FIND Real Estate as your advisor, discover a smarter path, built for the design-conscious individual.
            </motion.p>
          </div>
        </div>

        {/* Subtle separator with down indicator */}
        <div className="flex justify-center mt-20">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="p-2 border border-art-line rounded-none"
          >
            <ArrowDown className="w-4 h-4 text-art-accent" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
