import { motion } from 'motion/react';
import { Quote, Sparkles } from 'lucide-react';

export default function TestimonialsSection() {
  const list = [
    {
      id: 't-1',
      name: 'Dr. Alistair & Clara Vance',
      role: 'Acquisitions of Converted Spaces',
      quote: 'Eleanor and the FIND advisory spent months understanding our spatial boundaries and material demands. The Society Hill carriage house is an absolute structural dream of historical preservation.',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200'
    },
    {
      id: 't-2',
      name: 'Devon Kincaid',
      role: 'Design Director, Apex Group',
      quote: 'We demanded board-formed raw concrete styling set in absolute isolation. The Brutalist Pavilion exceeded our wildest expectations. FIND negotiated private bank rates effortlessly.',
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200'
    }
  ];

  return (
    <section
      id="testimonials"
      className="bg-art-bg py-20 md:py-28 text-art-ink relative border-b border-art-line overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="font-mono text-xs uppercase tracking-widest text-art-accent font-semibold mb-2">Vouched Standards</p>
          <h3 className="font-serif font-light text-3xl md:text-4xl text-art-ink">
            Don’t Take <span className="font-serif font-bold italic text-art-accent">Our Word</span> For It
          </h3>
        </div>

        {/* Side-by-Side Testimonial Cards Layout matching the video columns! */}
        <div id="testimonials-grid" className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto items-center">
          {list.map((item, idx) => (
            <motion.div
              id={item.id}
              key={item.id}
              initial={{ opacity: 0, x: idx === 0 ? -25 : 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-white border border-art-line rounded-none p-8 relative flex flex-col justify-between min-h-[280px] shadow-[10px_10px_0px_rgba(26,26,26,0.06)] hover:shadow-[14px_14px_0px_var(--color-art-accent)] hover:border-art-accent transition-all duration-300"
            >
              <div className="absolute top-6 right-6 text-art-accent/15">
                <Quote className="w-12 h-12 stroke-[0.5]" />
              </div>

              <p className="font-serif font-light text-art-ink text-sm md:text-base leading-relaxed relative z-10 mb-8 italic">
                "{item.quote}"
              </p>

              <div className="flex items-center space-x-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-10 h-10 rounded-none object-cover border border-art-line"
                />
                <div className="text-left">
                  <h5 className="font-serif font-black italic text-sm text-art-ink">{item.name}</h5>
                  <p className="font-mono text-art-accent text-[9px] font-bold uppercase tracking-wide">{item.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
