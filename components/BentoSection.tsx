import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, Code2, Globe, Database, Cpu, Wifi, MapPin, Coffee, Github, Linkedin, ArrowUpRight, Phone, Mail, Clock, Calendar } from 'lucide-react';
import { SKILLS } from '../constants';
import { TextReveal } from './TextReveal';
import { DiscordIcon, DISCORD_USERNAME, useCopyDiscord } from './Discord';


const DiscordCopyText = () => {
  const { copied, copy } = useCopyDiscord();
  return (
    <button type="button" onClick={copy} title="Copy Discord username" className="text-xs text-zinc-300 font-mono hover:text-accent-400 transition-colors">
      {copied ? 'Copied!' : DISCORD_USERNAME}
    </button>
  );
};

const DiscordButton = () => {
  const { copied, copy } = useCopyDiscord();
  return (
    <button type="button" onClick={copy} className="relative text-zinc-300 hover:text-white transition-colors hover:scale-125 transform duration-200 p-2 rounded-lg hover:bg-white/5" title={copied ? 'Copied!' : `Discord: ${DISCORD_USERNAME} (click to copy)`}>
      <DiscordIcon size={20} />
      {copied && <span className="absolute -top-6 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] font-mono text-accent-400">Copied!</span>}
    </button>
  );
};

const BentoCard = ({ children, className = "", delay = 0 }: { children?: React.ReactNode; className?: string; delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.95, y: 20 }}
    whileInView={{ opacity: 1, scale: 1, y: 0 }}
    whileHover={{ scale: 1.02, y: -5, borderColor: "rgba(255,255,255,0.2)" }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay, ease: "easeOut" }}
    className={`glass-panel p-6 rounded-2xl relative group overflow-hidden border border-white/5 transition-colors ${className}`}
  >
    <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    <div className="absolute bottom-0 right-0 w-[1px] h-full bg-gradient-to-b from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    <div className="relative z-10 h-full">{children}</div>
  </motion.div>
);

const BentoSection: React.FC = () => {
  return (
    <section id="about" className="py-20 px-6 relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
                <h3 className="text-zinc-300 font-mono text-xs tracking-[0.2em] uppercase mb-4">Architecture</h3>
                <TextReveal text="Inside The System" className="text-5xl font-light tracking-tight text-white" />
            </div>
            <p className="text-zinc-200 max-w-sm text-sm leading-relaxed">
              A curated overview of my technical arsenal and professional footprint.
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 h-auto md:h-[700px]">
          
          {/* Main Bio */}
          <BentoCard className="md:col-span-2 md:row-span-2 flex flex-col justify-between bg-zinc-900/40">
            <div>
                {/* Profile Picture Section */}
                <div className="flex items-start gap-4 mb-6">
                    <div className="relative group/profile">
                        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-accent-400/20 to-accent-900/20 blur-xl group-hover:blur-2xl transition-all duration-300" />
                        <img 
                            src="/profile/profile.jpg" 
                            alt="Ysa Victorio" 
                            className="relative w-20 h-20 rounded-full object-cover border-2 border-white/10 group-hover:border-accent-400/50 transition-all duration-300 group-hover:scale-105 shadow-lg"
                        />
                        <div className="absolute bottom-0 right-0 w-5 h-5 bg-green-500 rounded-full border-2 border-zinc-900 shadow-lg">
                            <div className="w-full h-full bg-green-500 rounded-full animate-pulse" />
                        </div>
                    </div>
                    <div className="flex-1">
                        <h3 className="text-2xl font-light text-white mb-1">Full-Stack &amp; Software Developer</h3>
                        <p className="text-xs text-zinc-400 font-mono uppercase tracking-wider">Ysa Victorio</p>
                        <a
                          href="https://yvlabs.online/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-accent-400 transition-colors hover:text-white"
                        >
                          Founder · YV Labs
                          <ArrowUpRight size={12} />
                        </a>
                    </div>
                </div>
                <p className="text-zinc-300 leading-relaxed font-light">
                    Full-Stack Developer with 3+ years of experience building websites, web applications, custom
                    software systems, and business automation solutions for international clients, established
                    organizations, and growing businesses. Experienced in collaborating with clients across different
                    industries and delivering digital solutions that streamline operations, improve business processes,
                    and enhance user experience. Passionate about building reliable, responsive, and scalable
                    applications that solve real-world problems.
                </p>
            </div>
            <div className="mt-8 space-y-3">
                <div className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-accent-400 animate-pulse shadow-[0_0_10px_#38bdf8]" />
                    <span className="text-zinc-300 text-xs font-mono uppercase tracking-wider">Open for Contracts</span>
                </div>
                <div className="pl-5 border-l border-white/10 space-y-2">
                    <p className="text-zinc-400 text-xs font-light leading-relaxed">
                        Available for freelance projects, consulting, and long-term collaborations.
                    </p>
                    <div className="flex flex-wrap gap-2">
                        <span className="text-xs text-accent-400 bg-accent-900/20 border border-accent-900/30 px-2.5 py-1.5 rounded font-mono">
                            React / Next.js
                        </span>
                        <span className="text-xs text-accent-400 bg-accent-900/20 border border-accent-900/30 px-2.5 py-1.5 rounded font-mono">
                            Node.js / TypeScript
                        </span>
                        <span className="text-xs text-accent-400 bg-accent-900/20 border border-accent-900/30 px-2.5 py-1.5 rounded font-mono">
                            Full Stack
                        </span>
                    </div>
                </div>
            </div>
          </BentoCard>

          {/* Stack */}
          <BentoCard className="md:col-span-1 md:row-span-2 bg-zinc-900/20" delay={0.1}>
            <div className="h-full flex flex-col">
                <h3 className="text-sm font-bold text-white mb-8 uppercase tracking-widest flex items-center gap-2">
                    <Cpu size={14} className="text-zinc-300 group-hover:text-white transition-colors" />
                    Stack
                </h3>
                <div className="flex-1 space-y-6">
                    {SKILLS.map((skill, i) => {
                        const IconComponent = skill.icon;
                        return (
                            <div key={i} className="group/item">
                                <div className="flex items-center justify-between text-xs font-mono text-zinc-300 mb-2 group-hover/item:text-white transition-colors">
                                    <div className="flex items-center gap-2">
                                        <IconComponent size={14} className="text-zinc-400 group-hover/item:text-accent-400 transition-colors" />
                                        <span>{skill.name}</span>
                                    </div>
                                    <span>0{Math.floor(skill.level / 10)}</span>
                                </div>
                                <div className="h-[1px] bg-zinc-800 w-full overflow-hidden">
                                    <motion.div 
                                        initial={{ width: 0 }}
                                        whileInView={{ width: `${skill.level}%` }}
                                        transition={{ duration: 1.5, delay: 0.2 + (i * 0.1), ease: "circOut" }}
                                        className="h-full bg-white group-hover/item:bg-accent-400 transition-colors"
                                    />
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
          </BentoCard>

          {/* Location + Connect */}
          <div className="md:col-span-1 md:row-span-2 flex h-full flex-col gap-4">
          <BentoCard className="flex-1 bg-zinc-900/30" delay={0.2}>
             <div className="flex flex-col h-full justify-between">
                <div>
                    <div className="flex justify-between items-start mb-4">
                        <MapPin className="text-zinc-400 group-hover:text-accent-400 transition-colors" size={20} />
                        <ArrowUpRight className="text-zinc-500 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" size={16} />
                    </div>
                    <div className="space-y-4">
                        <div>
                            <p className="text-lg text-white font-light group-hover:translate-x-1 transition-transform">Cabiao, Nueva Ecija</p>
                            <p className="text-xs text-zinc-300 font-mono mt-1">PHILIPPINES</p>
                        </div>
                        <div className="space-y-3 pt-3 border-t border-white/10">
                            <div className="flex items-center gap-2">
                                <Phone className="text-zinc-400 group-hover:text-accent-400 transition-colors" size={14} />
                                <a href="tel:+639353621724" className="text-xs text-zinc-300 font-mono hover:text-accent-400 transition-colors">+63 935 362 1724</a>
                            </div>
                            <div className="flex items-center gap-2">
                                <Mail className="text-zinc-400 group-hover:text-accent-400 transition-colors" size={14} />
                                <a href="mailto:ysrvictorio@gmail.com" className="text-xs text-zinc-300 font-mono hover:text-accent-400 transition-colors break-all">ysrvictorio@gmail.com</a>
                            </div>
                            <div className="flex items-center gap-2">
                                <DiscordIcon className="text-zinc-400 group-hover:text-accent-400 transition-colors" size={14} />
                                <DiscordCopyText />
                            </div>
                        </div>
                        <div className="space-y-2.5 pt-3 border-t border-white/10">
                            <div className="flex items-center gap-2">
                                <Clock className="text-zinc-400 group-hover:text-accent-400 transition-colors" size={14} />
                                <span className="text-xs text-zinc-300 font-mono">PHT (UTC+8)</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Calendar className="text-zinc-400 group-hover:text-accent-400 transition-colors" size={14} />
                                <span className="text-xs text-zinc-300 font-mono">Available Now</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="mt-4 pt-3 border-t border-white/10">
                    <p className="text-xs text-zinc-500 font-mono uppercase tracking-wider">Remote / On-site</p>
                </div>
             </div>
          </BentoCard>

          {/* Socials - Positioned below Location */}
          <BentoCard className="flex flex-col justify-between bg-white/[0.02]" delay={0.3}>
             <div>
                <h3 className="text-sm font-bold text-white mb-4 uppercase tracking-widest flex items-center gap-2">
                    <Wifi size={14} className="text-zinc-300 group-hover:text-white transition-colors" />
                    Connect
                </h3>
                <p className="text-xs text-zinc-400 font-light mb-6 leading-relaxed">
                    Follow my journey and connect for collaborations.
                </p>
             </div>
             <div className="flex gap-4">
                 <a href="https://github.com/uno-00" target="_blank" rel="noopener noreferrer" className="text-zinc-300 hover:text-white transition-colors hover:scale-125 transform duration-200 p-2 rounded-lg hover:bg-white/5" title="GitHub">
                    <Github size={20} />
                 </a>
                 <a href="https://www.linkedin.com/in/yv020804/" target="_blank" rel="noopener noreferrer" className="text-zinc-300 hover:text-white transition-colors hover:scale-125 transform duration-200 p-2 rounded-lg hover:bg-white/5" title="LinkedIn">
                    <Linkedin size={20} />
                 </a>
                 <a href="mailto:ysrvictorio@gmail.com" className="text-zinc-300 hover:text-white transition-colors hover:scale-125 transform duration-200 p-2 rounded-lg hover:bg-white/5" title="Email">
                    <Mail size={20} />
                 </a>
                 <a href="https://yvlabs.online/" target="_blank" rel="noopener noreferrer" className="text-zinc-300 hover:text-white transition-colors hover:scale-125 transform duration-200 p-2 rounded-lg hover:bg-white/5" title="YV Labs">
                    <Globe size={20} />
                 </a>
                 <DiscordButton />
             </div>
          </BentoCard>
          </div>

        </div>
      </div>
    </section>
  );
};

export default BentoSection;
