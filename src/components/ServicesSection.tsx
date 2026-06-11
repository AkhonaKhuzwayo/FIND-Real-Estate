import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Calculator, CheckCircle2, Calendar, ShieldCheck, Mail, Sparkles } from 'lucide-react';

export default function ServicesSection() {
  const [activeTab, setActiveTab] = useState<'buy' | 'sell' | 'rent'>('buy');

  // Interactive Calculator State
  const [mortgageHomeValue, setMortgageHomeValue] = useState(1500000);
  const [mortgageDownPayment, setMortgageDownPayment] = useState(300000);
  const [mortgageRate, setMortgageRate] = useState(6.5);
  const [mortgageTerm, setMortgageTerm] = useState(30);

  // Calculated Mortgage output
  const principal = mortgageHomeValue - mortgageDownPayment;
  const monthlyRate = mortgageRate / 100 / 12;
  const numberOfPayments = mortgageTerm * 12;
  const monthlyPayment = principal > 0 
    ? (principal * monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) / (Math.pow(1 + monthlyRate, numberOfPayments) - 1)
    : 0;

  // Interactive Selling consultation scheduling state
  const [sellerName, setSellerName] = useState('');
  const [sellerEmail, setSellerEmail] = useState('');
  const [sellerPropertyType, setSellerPropertyType] = useState('Penthouse');
  const [sellerAgent, setSellerAgent] = useState('Eleanor Sterling');
  const [scheduleSuccess, setScheduleSuccess] = useState(false);

  // Interactive renter prequalification ratios
  const [renterAnnualIncome, setRenterAnnualIncome] = useState(120000);
  const [renterTargetRent, setRenterTargetRent] = useState(4000);
  const ratio = renterTargetRent * 40; // Standard 40x rent rule
  const isQualified = renterAnnualIncome >= ratio;

  const handleSellerSchedule = (e: React.FormEvent) => {
    e.preventDefault();
    if (sellerName && sellerEmail) {
      setScheduleSuccess(true);
      setTimeout(() => setScheduleSuccess(false), 5000);
    }
  };

  return (
    <section
      id="services"
      className="relative bg-art-bg text-art-ink py-24 md:py-32 overflow-hidden border-b border-art-line"
    >
      <div className="absolute top-0 left-0 w-full h-[1px] bg-art-line" />

      <div className="max-w-7xl mx-auto px-6">
        <label className="font-mono text-art-accent text-[11px] uppercase tracking-widest block mb-4 font-bold">Inside the Ecosystem</label>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column - Large text select (Buy / Sell / Rent) */}
          <div className="lg:col-span-4 flex flex-col justify-start space-y-4">
            <h2 className="font-serif font-light text-4xl md:text-5xl text-art-muted tracking-tight mb-8">
              How <span className="text-art-ink font-bold">FIND</span><br />Can Help You
            </h2>

            <div className="flex flex-col space-y-1">
              {(['buy', 'sell', 'rent'] as const).map((tab) => (
                <button
                  id={`tab-select-${tab}`}
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`w-full text-left py-4 px-2 font-serif text-3xl md:text-4xl lg:text-5xl tracking-tight transition-all uppercase flex items-center justify-between group cursor-pointer font-black italic ${
                    activeTab === tab
                      ? 'text-art-ink border-l-3 border-art-accent pl-6'
                      : 'text-art-muted hover:text-art-ink pl-2'
                  }`}
                >
                  <span>{tab}</span>
                  <ArrowUpRight className={`w-8 h-8 transition-transform duration-300 ${
                    activeTab === tab ? 'translate-x-1.5 -translate-y-1.5 text-art-accent' : 'text-art-muted group-hover:text-art-ink'
                  }`} />
                </button>
              ))}
            </div>
          </div>

          {/* Right Column - Fully Interactive Dashboards */}
          <div className="lg:col-span-8 bg-white border border-art-line p-6 md:p-10 rounded-none shadow-[16px_16px_0px_rgba(26,26,26,0.06)] min-h-[500px]">
            <AnimatePresence mode="wait">
              
              {/* Buy Interactive Dashboard Tab */}
              {activeTab === 'buy' && (
                <motion.div
                  key="buy-tab"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: -20, x: -20 }}
                  transition={{ duration: 0.5 }}
                  className="space-y-8 text-left"
                >
                  <div className="flex justify-between items-start border-b border-art-line pb-5">
                    <div>
                      <h3 className="font-serif font-black italic text-2xl text-art-ink mb-2">Buy Premium Curation</h3>
                      <p className="text-art-muted text-sm font-sans font-light">Secure vetted physical architectural items with private bank rates.</p>
                    </div>
                    <span className="px-3 py-1 bg-art-bg border border-art-line rounded-none font-mono text-[9px] font-bold uppercase text-art-ink tracking-wider">
                      Methodology 01
                    </span>
                  </div>

                  {/* Bullet points mapping */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-start space-x-3 text-art-muted text-xs">
                      <CheckCircle2 className="w-5 h-5 text-art-accent mt-0.5 shrink-0" />
                      <span>Direct access to private off-market listings in Philadelphia and Miami Beach.</span>
                    </div>
                    <div className="flex items-start space-x-3 text-art-muted text-xs">
                      <CheckCircle2 className="w-5 h-5 text-art-accent mt-0.5 shrink-0" />
                      <span>Elite legal advisory and full transactional security handled internally.</span>
                    </div>
                  </div>

                  {/* HIGH-CRAFT Interactive mortgage calculator tool */}
                  <div className="bg-art-bg border border-art-line p-6 rounded-none space-y-6">
                    <div className="flex items-center space-x-2 text-art-ink font-sans font-semibold text-xs">
                      <Calculator className="w-4 h-4 text-art-accent" />
                      <span>Private Banking Monthly Payment Estimator</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Home Value slider */}
                      <div className="flex flex-col space-y-1.5">
                        <div className="flex justify-between text-[11px] font-mono text-art-muted font-bold">
                          <span>Home Value</span>
                          <span>${(mortgageHomeValue / 1000000).toFixed(2)}M</span>
                        </div>
                        <input
                          id="calc-home-value"
                          type="range"
                          min={500000}
                          max={10000000}
                          step={100000}
                          value={mortgageHomeValue}
                          onChange={(e) => {
                            setMortgageHomeValue(Number(e.target.value));
                            if (mortgageDownPayment > Number(e.target.value)) {
                              setMortgageDownPayment(Math.floor(Number(e.target.value) * 0.2));
                            }
                          }}
                          className="w-full h-1 bg-white border border-art-line rounded-none appearance-none cursor-pointer accent-art-accent"
                        />
                      </div>

                      {/* Down Payment slider */}
                      <div className="flex flex-col space-y-1.5">
                        <div className="flex justify-between text-[11px] font-mono text-art-muted font-bold">
                          <span>Down Payment</span>
                          <span>${(mortgageDownPayment / 1000).toFixed(0)}k</span>
                        </div>
                        <input
                          id="calc-down-payment"
                          type="range"
                          min={100000}
                          max={mortgageHomeValue}
                          step={50000}
                          value={mortgageDownPayment}
                          onChange={(e) => setMortgageDownPayment(Number(e.target.value))}
                          className="w-full h-1 bg-white border border-art-line rounded-none appearance-none cursor-pointer accent-art-accent"
                        />
                      </div>

                      {/* Interest Rate selector info */}
                      <div className="flex flex-col space-y-1.5">
                        <div className="flex justify-between text-[11px] font-mono text-art-muted font-bold">
                          <span>Interest Rate</span>
                          <span>{mortgageRate}%</span>
                        </div>
                        <input
                          id="calc-interest-rate"
                          type="range"
                          min={4.0}
                          max={9.0}
                          step={0.1}
                          value={mortgageRate}
                          onChange={(e) => setMortgageRate(Number(e.target.value))}
                          className="w-full h-1 bg-white border border-art-line rounded-none appearance-none cursor-pointer accent-art-accent"
                        />
                      </div>

                      {/* Return payments summary */}
                      <div className="flex items-center justify-between bg-white p-4 border border-art-line rounded-none md:col-span-1">
                        <div>
                          <p className="text-art-accent font-mono text-[9px] uppercase font-bold">Estimated Private Rate</p>
                          <p className="text-art-ink font-serif font-black italic text-xl">${Math.round(monthlyPayment).toLocaleString()}/mo</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Sell Interactive Consultation Portal */}
              {activeTab === 'sell' && (
                <motion.div
                  key="sell-tab"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: -20, x: -20 }}
                  transition={{ duration: 0.5 }}
                  className="space-y-8 text-left"
                >
                  <div className="flex justify-between items-start border-b border-art-line pb-5">
                    <div>
                      <h3 className="font-serif font-black italic text-2xl text-art-ink mb-2">Sell At Premium Valuations</h3>
                      <p className="text-art-muted text-sm font-sans font-light">Showcase your property architectural layouts across our exclusive domestic roster.</p>
                    </div>
                    <span className="px-3 py-1 bg-art-bg border border-art-line rounded-none font-mono text-[9px] font-bold uppercase text-art-ink tracking-wider">
                      Methodology 02
                    </span>
                  </div>

                  {/* Consultation Interactive Booking Form */}
                  <div className="bg-art-bg border border-art-line p-5 rounded-none space-y-4">
                    <p className="font-mono text-[10px] uppercase text-art-accent font-bold flex items-center space-x-1">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>Request a Private Listing Valuation</span>
                    </p>

                    {scheduleSuccess ? (
                      <div className="p-6 border border-art-line bg-white rounded-none text-center flex flex-col items-center py-10 space-y-3 shadow-md">
                        <ShieldCheck className="w-10 h-10 text-art-accent animate-pulse" />
                        <h4 className="font-serif font-black italic text-lg text-art-ink">Consulation Request Received</h4>
                        <p className="text-art-muted text-xs text-center max-w-sm">
                          Our lead listing specialist will contact you privately within 12 hours with structural comparable studies.
                        </p>
                      </div>
                    ) : (
                      <form id="sell-consult-form" onSubmit={handleSellerSchedule} className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <input
                            id="sell-name"
                            type="text"
                            placeholder="Your Name"
                            value={sellerName}
                            onChange={(e) => setSellerName(e.target.value)}
                            required
                            className="bg-white border border-art-line px-4 py-2.5 rounded-none text-xs text-art-ink placeholder-art-muted focus:outline-none focus:border-art-accent w-full"
                          />
                          <input
                            id="sell-email"
                            type="email"
                            placeholder="Your Contact Email"
                            value={sellerEmail}
                            onChange={(e) => setSellerEmail(e.target.value)}
                            required
                            className="bg-white border border-art-line px-4 py-2.5 rounded-none text-xs text-art-ink placeholder-art-muted focus:outline-none focus:border-art-accent w-full"
                          />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                          <select
                            id="sell-prop-type"
                            value={sellerPropertyType}
                            onChange={(e) => setSellerPropertyType(e.target.value)}
                            className="bg-white border border-art-line px-4 py-2.5 rounded-none text-xs text-art-ink focus:outline-none focus:border-art-accent w-full cursor-pointer"
                          >
                            <option value="Penthouse">Penthouse Apartment</option>
                            <option value="Villa">Concrete Villa</option>
                            <option value="Townhouse">Historic Townhouse</option>
                          </select>

                          <select
                            id="sell-agent-select"
                            value={sellerAgent}
                            onChange={(e) => setSellerAgent(e.target.value)}
                            className="bg-white border border-art-line px-4 py-2.5 rounded-none text-xs text-art-ink focus:outline-none focus:border-art-accent w-full cursor-pointer"
                          >
                            <option value="Eleanor Sterling">Eleanor Sterling (Philadelphia)</option>
                            <option value="Marcus Vance">Marcus Vance (Miami Beach)</option>
                            <option value="Sienna Brooks">Sienna Brooks (New York)</option>
                          </select>
                        </div>

                        <button
                          id="sell-form-submit"
                          type="submit"
                          className="w-full bg-art-ink hover:bg-art-accent text-art-bg hover:text-white border border-art-ink text-xs font-serif font-bold italic py-3 rounded-none flex items-center justify-center space-x-1 transition-colors uppercase whitespace-nowrap cursor-pointer"
                        >
                          <Mail className="w-3.5 h-3.5" />
                          <span>Request Private Appraisal</span>
                        </button>
                      </form>
                    )}
                  </div>
                </motion.div>
              )}

              {/* Rent Pre-Qualification Assistant Tab */}
              {activeTab === 'rent' && (
                <motion.div
                  key="rent-tab"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: -20, x: -20 }}
                  transition={{ duration: 0.5 }}
                  className="space-y-8 text-left"
                >
                  <div className="flex justify-between items-start border-b border-art-line pb-5">
                    <div>
                      <h3 className="font-serif font-black italic text-2xl text-art-ink mb-2">Exquisite Flexible Leasehold</h3>
                      <p className="text-art-muted text-sm font-sans font-light">Lease fully furnished sky apartments and historical lofts on customized time models.</p>
                    </div>
                    <span className="px-3 py-1 bg-art-bg border border-art-line rounded-none font-mono text-[9px] font-bold uppercase text-art-ink tracking-wider">
                      Methodology 03
                    </span>
                  </div>

                  {/* Pre-Qual Ratio Assessment Gauge */}
                  <div className="bg-art-bg border border-art-line p-6 rounded-none space-y-6">
                    <div className="flex items-center justify-between text-art-ink font-sans font-semibold text-xs border-b border-art-line pb-3">
                      <span>Rent Pre-Qualification Assistant</span>
                      <span className="text-art-accent font-mono text-[9px] uppercase font-bold text-neutral-500">40x Lease ratio</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Annual income input field */}
                      <div className="flex flex-col space-y-1.5">
                        <label className="text-[10px] text-art-muted font-bold font-mono uppercase">Gross Annual Income</label>
                        <div className="relative">
                          <span className="absolute left-3.5 top-2.5 text-art-muted text-xs">$</span>
                          <input
                            id="rent-annual-income-input"
                            type="number"
                            value={renterAnnualIncome}
                            onChange={(e) => setRenterAnnualIncome(Number(e.target.value))}
                            className="bg-white border border-art-line rounded-none px-7 py-2.5 text-xs text-art-ink focus:outline-none focus:border-art-accent w-full font-mono"
                          />
                        </div>
                      </div>

                      {/* Monthly target rent input */}
                      <div className="flex flex-col space-y-1.5">
                        <label className="text-[10px] text-art-muted font-bold font-mono uppercase">Target Monthly Lease</label>
                        <div className="relative">
                          <span className="absolute left-3.5 top-2.5 text-art-muted text-xs">$</span>
                          <input
                            id="rent-target-input"
                            type="number"
                            value={renterTargetRent}
                            onChange={(e) => setRenterTargetRent(Number(e.target.value))}
                            className="bg-white border border-art-line rounded-none px-7 py-2.5 text-xs text-art-ink focus:outline-none focus:border-art-accent w-full font-mono"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Pre-Qual results visual status */}
                    <div className={`p-4 border rounded-none flex items-center justify-between transition-colors ${
                      isQualified ? 'bg-emerald-50 border-emerald-300 text-emerald-900' : 'bg-amber-50 border-amber-300 text-amber-900'
                    }`}>
                      <div>
                        <p className="font-serif font-black italic text-sm">
                          Status: {isQualified ? 'Pre-Qualified' : 'Requires Co-Signer / Guarantor'}
                        </p>
                        <p className="text-xs opacity-80 mt-1">
                          {isQualified 
                            ? 'Your financial profile matches luxury leasing thresholds.' 
                            : `Recommended income for $${renterTargetRent.toLocaleString()}/mo is $${ratio.toLocaleString()}/year.`}
                        </p>
                      </div>
                      <div className={`p-1.5 rounded-full ${isQualified ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                        <ShieldCheck className="w-5 h-5" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
