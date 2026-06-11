import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { DollarSign, Landmark, Building, ArrowRight, X } from 'lucide-react';

export default function BeyondBuyingSection() {
  const [activeModalId, setActiveModalId] = useState<string | null>(null);

  const programs = [
    {
      id: 'p-1',
      icon: DollarSign,
      title: 'Mortgage Advisory Services',
      description: 'Private banking liaisons. We coordinate customized financing channels with elite underwriters to deliver unmatched, flexible loan packages.',
      detailHtml: `Our private mortgage desk maintains relationships with over 18 boutique investment houses. We construct financing packages for:
      <ul>
        <li>• Non-traditional asset configurations and brutalist renovations</li>
        <li>• Elite multi-collateral cash constructs</li>
        <li>• Leveraged residential lines at institutional interest tiers</li>
      </ul>`
    },
    {
      id: 'p-2',
      icon: Landmark,
      title: 'Property Portfolio Management',
      description: 'Wealth preservation. Full custodial portfolio administration assisting institutional collections and high-net-worth real estate expansion.',
      detailHtml: `Preserving and multiplying physical asset portfolios. Our comprehensive program incorporates:
      <ul>
        <li>• Quarterly yield assessments and liquidity analysis</li>
        <li>• Strategic asset conversions and tax-optimized transactions</li>
        <li>• Comprehensive structural audit administration</li>
      </ul>`
    },
    {
      id: 'p-3',
      icon: Building,
      title: 'Custom & Commercial Development',
      description: 'Bespoke assemblies. Partner with the FIND engineering and architect consultancies to remodel, construct, or layout custom structures.',
      detailHtml: `Creating uncompromised physical statements. From parcel acquisition to structural realization:
      <ul>
        <li>• Architectural zoning and historic code authorization</li>
        <li>• Heavy concrete and timber fabrication coordination</li>
        <li>• Modern indoor-outdoor transition landscape styling</li>
      </ul>`
    }
  ];

  const currentProgram = programs.find(p => p.id === activeModalId);

  return (
    <section
      id="beyond-buying"
      className="bg-white py-20 md:py-28 text-art-ink relative border-b border-art-line"
    >
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16">
          <div className="max-w-2xl text-left">
            <p className="font-mono text-xs uppercase tracking-widest text-art-accent font-semibold mb-2">Extended Capabilities</p>
            <h3 className="font-serif font-light text-3xl md:text-4xl text-art-ink tracking-tight">
              Beyond <span className="text-art-accent font-bold font-serif italic">Buying</span> & Selling
            </h3>
          </div>
          <p className="text-art-muted text-sm max-w-sm font-sans font-light text-left mt-4 lg:mt-0">
            A comprehensive, institutional approach to high-end domestic property curation and structural creation.
          </p>
        </div>

        {/* Carousel / Cards Grid */}
        <div id="service-programs-grid" className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {programs.map((prog, idx) => {
            const Icon = prog.icon;
            return (
              <motion.div
                id={prog.id}
                key={prog.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="bg-white border border-art-line rounded-none p-6 flex flex-col justify-between shadow-[8px_8px_0px_rgba(26,26,26,0.06)] hover:shadow-[12px_12px_0px_var(--color-art-accent)] hover:border-art-accent transition-all duration-300"
              >
                <div>
                  <div className="w-10 h-10 rounded-none bg-art-bg border border-art-line text-art-accent flex items-center justify-center mb-6">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="font-serif font-black italic text-lg text-art-ink mb-3 tracking-tight">
                    {prog.title}
                  </h4>
                  <p className="font-sans font-light text-art-muted text-xs leading-relaxed mb-6">
                    {prog.description}
                  </p>
                </div>

                <button
                  id={`learn-more-${prog.id}`}
                  onClick={() => setActiveModalId(prog.id)}
                  className="flex items-center space-x-1.5 text-xs font-mono uppercase text-art-accent hover:text-art-ink font-semibold transition-colors cursor-pointer text-left self-start mt-4"
                >
                  <span>Learn more</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Program Details Modal */}
      <AnimatePresence>
        {activeModalId && currentProgram && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.55 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveModalId(null)}
              className="absolute inset-0 bg-art-ink/40 backdrop-blur-xs"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-white border border-art-line w-full max-w-xl p-8 rounded-none relative z-10 text-left shadow-[16px_16px_0px_rgba(26,26,26,0.3)] text-art-ink"
            >
              <button
                id="close-program-modal"
                onClick={() => setActiveModalId(null)}
                className="absolute top-6 right-6 text-art-muted hover:text-art-ink transition-colors"
                title="Close"
              >
                <X className="w-5 h-5" />
              </button>

              <p className="font-mono text-[10px] uppercase text-art-accent font-semibold tracking-wider mb-2">Program Specification</p>
              <h4 className="font-serif font-black italic text-xl text-art-ink mb-6 border-b border-art-line pb-3">{currentProgram.title}</h4>
              
              <div 
                className="text-art-muted text-xs font-sans font-light space-y-4 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: currentProgram.detailHtml }}
              />

              <div className="mt-8 flex justify-end">
                <button
                  id="modal-request-advisory"
                  onClick={() => {
                    setActiveModalId(null);
                    // Open contact form or scroll
                    const form = document.getElementById('sell-consult-form');
                    form?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="bg-art-ink hover:bg-art-accent text-art-bg hover:text-white border border-art-ink py-2.5 px-6 rounded-none text-xs font-serif font-bold italic tracking-wider transition-colors cursor-pointer"
                >
                  Consult Specialists
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
