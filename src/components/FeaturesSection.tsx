import { motion } from 'motion/react';
import { ChevronsRight, Eye, Zap, Milestone } from 'lucide-react';

export default function FeaturesSection() {
  const steps = [
    {
      id: 'step-1',
      icon: Eye,
      title: 'Got Clarity',
      description: 'Define your aesthetic boundaries. We help you isolate your exact architectural cravings and core geographic needs long before we arrange viewings.'
    },
    {
      id: 'step-2',
      icon: Zap,
      title: 'Move Forward',
      description: 'Progress with sheer momentum. We eliminate archaic friction, automating standard closing milestones to keep your acquisition fluid and stress-free.'
    },
    {
      id: 'step-3',
      icon: Milestone,
      title: 'Don’t Rent Your Career. Own It.',
      description: 'Our uniquely autonomous agent structure helps our partners compound their private brands, retaining elite commission limits and full support.'
    }
  ];

  return (
    <section
      id="features"
      className="relative bg-art-bg py-20 md:py-28 overflow-hidden border-b border-art-line"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Animated Directional Slider Line */}
        <div className="w-full flex items-center justify-between overflow-hidden border-y border-art-line bg-white/60 py-3.5 mb-16">
          <div className="flex items-center space-x-2 animate-marquee whitespace-nowrap">
            <span className="font-mono text-[10px] uppercase tracking-widest text-art-muted">Progressing Outward</span>
            <ChevronsRight className="w-4 h-4 text-art-accent inline" />
            <span className="font-serif italic font-bold text-xs tracking-widest text-art-ink">This isn't just about transactions</span>
            <ChevronsRight className="w-4 h-4 text-art-accent inline" />
            <span className="font-mono text-[10px] uppercase tracking-widest text-art-muted">It is about finding what moves you</span>
            <ChevronsRight className="w-4 h-4 text-art-accent inline" />
            <span className="font-serif italic font-semibold text-xs tracking-widest text-[#B08C46]">A smarter path to physical ownership</span>
          </div>
        </div>

        {/* Dynamic Highlight Columns */}
        <div id="features-grid" className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-12">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                id={step.id}
                key={step.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="group bg-white border border-art-line p-8 rounded-none shadow-[10px_10px_0px_rgba(197,160,89,0.15)] hover:shadow-[14px_14px_0px_var(--color-art-accent)] hover:border-art-accent transition-all duration-300 hover:-translate-y-1 relative"
              >
                <div className="w-10 h-10 rounded-none bg-art-bg border border-art-line flex items-center justify-center text-art-accent group-hover:bg-art-ink group-hover:text-art-bg group-hover:border-art-ink transition-all duration-300 mb-6">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="absolute top-8 right-8 text-sm font-serif italic text-art-accent font-black">
                  0{idx + 1}
                </div>
                <h4 className="font-serif font-black italic text-lg text-art-ink mb-3 group-hover:text-art-accent transition-colors">
                  {step.title}
                </h4>
                <p className="font-sans font-light text-art-muted text-xs leading-relaxed">
                  {step.description}
                </p>
                {/* Micro chevron arrow link */}
                <div className="flex items-center space-x-1.5 mt-6 text-[10px] font-mono uppercase font-semibold text-art-accent group-hover:text-art-ink transition-colors cursor-pointer">
                  <span>Learn methodology</span>
                  <ChevronsRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform text-art-accent" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
