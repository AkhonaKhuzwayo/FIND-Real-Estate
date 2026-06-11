import React, { useState } from 'react';
import { Mail, ArrowRight, Landmark, ShieldAlert, CheckCircle2 } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        setSuccess(true);
        setEmail('');
        setTimeout(() => setSuccess(false), 5000);
      }, 1000);
    }
  };

  return (
    <footer id="main-footer" className="bg-art-bg text-art-ink pt-20 pb-10 border-t border-art-line">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Main top grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16 items-start">
          
          {/* Column 1 - Newsletter */}
          <div className="lg:col-span-5 text-left space-y-4">
            <h4 className="font-serif font-black italic text-lg text-art-ink">Subscribe to our Newsletter</h4>
            <p className="font-sans font-light text-art-muted text-xs max-w-sm leading-relaxed">
              Receive confidential updates on upcoming custom off-market listings, architectural studies, and luxury investment guides.
            </p>

            {success ? (
              <div className="flex items-center space-x-2 text-emerald-800 text-xs font-mono py-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Subscription recorded successfully.</span>
              </div>
            ) : (
              <form id="footer-newsletter-form" onSubmit={handleSubscribe} className="relative max-w-sm flex items-center">
                <input
                  id="newsletter-email"
                  type="email"
                  placeholder="name@executivelease.dev"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full bg-white border border-art-line rounded-none px-4 py-3 text-xs text-art-ink focus:outline-none focus:border-art-accent placeholder-art-muted"
                />
                <button
                  id="newsletter-submit"
                  type="submit"
                  disabled={loading}
                  className="absolute right-2 p-1.5 rounded-none bg-art-ink hover:bg-art-accent text-white transition-colors cursor-pointer"
                  title="Subscribe"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>

          {/* Column 2 - Locations list */}
          <div className="lg:col-span-4 text-left grid grid-cols-2 gap-4">
            <div>
              <p className="font-mono text-art-accent text-[9px] uppercase tracking-wider font-bold mb-3">Philadelphia Office</p>
              <p className="text-art-muted text-xs font-sans font-light leading-relaxed">
                1810 Delancey Place<br />
                Rittenhouse Square<br />
                PA 19103
              </p>
            </div>
            <div>
              <p className="font-mono text-art-accent text-[9px] uppercase tracking-wider font-bold mb-3">Miami Beach Office</p>
              <p className="text-art-muted text-xs font-sans font-light leading-relaxed">
                88 Ocean Boulevard<br />
                Miami Beach<br />
                FL 33139
              </p>
            </div>
          </div>

          {/* Column 3 - Fast Links */}
          <div className="lg:col-span-3 text-left grid grid-cols-2 gap-4">
            <div>
              <p className="font-mono text-art-accent text-[9px] uppercase tracking-wider font-bold mb-3">Legal</p>
              <ul className="space-y-2 text-xs text-art-muted font-light font-sans">
                <li><a href="#" className="hover:text-art-ink transition-colors">Privacy Charter</a></li>
                <li><a href="#" className="hover:text-art-ink transition-colors">Licensed Terms</a></li>
                <li><a href="#" className="hover:text-art-ink transition-colors">Brokerage Info</a></li>
              </ul>
            </div>
            <div>
              <p className="font-mono text-art-accent text-[9px] uppercase tracking-wider font-bold mb-3">Systems</p>
              <ul className="space-y-2 text-xs text-art-muted font-light font-sans">
                <li><a href="#services" className="hover:text-art-ink transition-colors">Inside FIND</a></li>
                <li><a href="#beyond-buying" className="hover:text-art-ink transition-colors">Methodologies</a></li>
                <li><a href="#agents" className="hover:text-art-ink transition-colors">Partner Network</a></li>
              </ul>
            </div>
          </div>

        </div>

        {/* Big Bold Centers FIND footer logo exactly like the TikTok video! */}
        <div className="border-t border-art-line pt-10 mt-10 text-center flex flex-col items-center">
          <Landmark className="w-6 h-6 text-art-accent mb-4" />
          <h1 className="font-serif font-black text-7xl sm:text-9xl md:text-[8rem] tracking-[0.25em] text-art-line leading-none select-none uppercase mb-6 opacity-60">
            FIND
          </h1>

          <div className="flex flex-col sm:flex-row items-center justify-between w-full text-[10px] font-mono text-art-muted font-bold space-y-4 sm:space-y-0 uppercase">
            <span>© 2026 FIND Real Estate. All rights reserved.</span>
            <span>Broker License • RE-951804</span>
            <span className="flex items-center space-x-1 justify-center">
              <span className="w-1.5 h-1.5 rounded-full bg-art-accent animate-pulse" />
              <span>Secure Server Connected</span>
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}
