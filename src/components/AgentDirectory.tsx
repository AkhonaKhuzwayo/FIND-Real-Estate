import { useState } from 'react';
import { motion } from 'motion/react';
import { agents } from '../data/listings';
import { Flame, Award, Phone, Mail, Star, ChevronRight, MessageSquareCode } from 'lucide-react';

interface AgentDirectoryProps {
  onIntroduceAgent: (agentName: string, activeSpecialty: string) => void;
}

export default function AgentDirectory({ onIntroduceAgent }: AgentDirectoryProps) {
  const [selectedRegion, setSelectedRegion] = useState<string>('All');

  const regions = ['All', 'Philadelphia', 'Miami', 'New York'];

  const filteredAgents = selectedRegion === 'All'
    ? agents
    : agents.filter(agent => agent.region.includes(selectedRegion));

  return (
    <section
      id="agents"
      className="bg-art-bg py-20 md:py-28 text-art-ink relative border-b border-art-line"
    >
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div className="max-w-xl text-left">
            <p className="font-mono text-xs uppercase tracking-widest text-art-accent font-semibold mb-2">Our Human Network</p>
            <h3 className="font-serif font-light text-3xl md:text-4xl text-art-ink">
              Principal <span className="text-art-accent font-bold font-serif italic">Advisors</span> & Consultants
            </h3>
          </div>

          {/* Region Tabs filters */}
          <div id="agent-region-tabs" className="flex items-center space-x-2 mt-6 md:mt-0 overflow-x-auto bg-white border border-art-line px-2 py-1.5 rounded-none select-none">
            {regions.map(region => (
              <button
                id={`agent-filter-${region}`}
                key={region}
                onClick={() => setSelectedRegion(region)}
                className={`px-4 py-1 rounded-none text-xs font-mono transition-all cursor-pointer ${
                  selectedRegion === region
                    ? 'bg-art-ink text-art-bg font-semibold'
                    : 'text-art-muted hover:text-art-ink'
                }`}
              >
                {region}
              </button>
            ))}
          </div>
        </div>

        {/* Agents Grid */}
        <div id="agents-grid" className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {filteredAgents.map((agent, idx) => (
            <motion.div
              id={`agent-card-${agent.id}`}
              key={agent.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="bg-white border border-art-line rounded-none overflow-hidden shadow-[10px_10px_0px_rgba(26,26,26,0.06)] hover:shadow-[14px_14px_0px_rgba(197,160,89,0.22)] hover:border-art-accent transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Portrait */}
                <div className="relative aspect-[4/5] overflow-hidden bg-neutral-900">
                  <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent z-10" />
                  <img
                    src={agent.image}
                    alt={agent.name}
                    className="w-full h-full object-cover transform scale-100 transition-transform duration-[3s] hover:scale-105"
                  />
                  {/* Floating specialty badge */}
                  <div className="absolute top-4 left-4 z-20 flex items-center space-x-1.5 bg-white/95 backdrop-blur-md px-2.5 py-1 rounded-none border border-art-line shadow-sm">
                    <Star className="w-3 h-3 text-art-accent fill-art-accent" />
                    <span className="text-[10px] font-mono font-semibold text-art-ink tracking-wider">
                      {agent.rating.toFixed(1)} Specialist
                    </span>
                  </div>
                </div>

                {/* Description Bio Info */}
                <div className="p-6 text-left relative -mt-10 z-20">
                  <span className="font-mono text-[9px] font-bold uppercase text-art-accent tracking-wider bg-white border border-art-line px-2.5 py-1 rounded-none shadow-xs">{agent.role}</span>
                  <h4 className="font-serif font-black italic text-xl text-art-ink mt-3">{agent.name}</h4>
                  <p className="font-mono text-[10px] text-art-accent font-semibold uppercase mt-1 tracking-wider">{agent.region}</p>
                  
                  <p className="font-sans font-light text-art-muted text-xs mt-4 leading-relaxed line-clamp-3">
                    {agent.bio}
                  </p>

                  {/* Specialty Tags */}
                  <div className="flex flex-wrap gap-1.5 mt-5">
                    {agent.specialty.map((spec, i) => (
                      <span key={i} className="px-2 py-0.5 bg-art-bg text-[9px] text-art-ink border border-art-line rounded-none font-mono uppercase tracking-wide">
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Direct Call to Action controls */}
              <div className="p-6 pt-0 border-t border-art-line/50 mt-4 flex flex-col space-y-3">
                <div className="flex items-center justify-between text-[10px] font-mono text-art-muted font-semibold">
                  <span className="flex items-center space-x-1">
                    <Award className="w-3.5 h-3.5 text-art-accent" />
                    <span>Experience: {agent.experienceYears} Years</span>
                  </span>
                </div>

                {/* Dynamic AI Concierge introduction linkage */}
                <button
                  id={`introduce-btn-${agent.id}`}
                  onClick={() => onIntroduceAgent(agent.name, agent.specialty[0])}
                  className="w-full bg-art-ink hover:bg-art-accent text-art-bg hover:text-white border border-art-ink py-2.5 rounded-none text-xs font-serif font-bold italic tracking-wider flex items-center justify-center space-x-2 transition-colors cursor-pointer"
                >
                  <MessageSquareCode className="w-4 h-4 text-art-accent animate-pulse" />
                  <span>Introduce via AI Concierge</span>
                </button>
              </div>

            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
