import { BookOpen, CheckSquare, FileCheck, Home, Menu, MessageSquare, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';

const navItems = [
  { id: 'home', icon: Home, label: 'Overview' },
  { id: 'projects', icon: BookOpen, label: 'Assignments' },
  { id: 'evidence', icon: FileCheck, label: 'Evidence' },
  { id: 'rubric', icon: CheckSquare, label: 'Rubric' },
  { id: 'summary', icon: MessageSquare, label: 'Reflection' },
];

export default function Sidebar({ activeTab, setActiveTab, isMobileOpen, setIsMobileOpen }) {
  const { student } = portfolioData;
  const selectTab = (id) => {
    setActiveTab(id);
    setIsMobileOpen(false);
  };

  return (
    <>
      <header className="portfolio-sidebar fixed inset-x-0 top-0 z-50 border-b border-white/50 bg-white/45 shadow-[0_18px_70px_-52px_rgba(36,101,126,0.72)] backdrop-blur-3xl">
        <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 xl:px-12">
          <button type="button" onClick={() => selectTab('home')} className="group min-w-0 text-left">
            <p className="font-display text-[24px] font-semibold leading-none text-cherry sm:text-[30px]">Digital Portfolio</p>
            <p className="mt-1 truncate text-[9px] font-extrabold uppercase tracking-[0.16em] text-muted-dark">Hoàng Thị Nhật Ánh / Academic Year {student.academicYear}</p>
          </button>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Portfolio sections">
            {navItems.map((item, index) => {
              const Icon = item.icon;
              const isActive = item.id === activeTab;
              return (
                <button type="button" key={item.id} onClick={() => selectTab(item.id)} className={`group relative inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-[10px] font-extrabold uppercase tracking-[0.12em] transition-all ${isActive ? 'text-burgundy' : 'text-muted-dark hover:bg-white/45 hover:text-cherry'}`}>
                  {isActive && <motion.span layoutId="topnav-active" className="absolute inset-0 rounded-full border border-white/80 bg-cyan/15 shadow-[0_12px_32px_-24px_rgba(0,103,125,0.8)]" transition={{ type: 'spring', stiffness: 420, damping: 32 }} />}
                  <Icon size={15} strokeWidth={1.8} className="relative z-10" />
                  <span className="relative z-10">{String(index + 1).padStart(2, '0')} {item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="hidden shrink-0 items-center gap-3 md:flex">
            <span className="editorial-label rounded-full border border-white/70 bg-white/45 px-4 py-2">English Language & Culture</span>
          </div>

          <button type="button" aria-label={isMobileOpen ? 'Đóng menu' : 'Mở menu'} aria-expanded={isMobileOpen} onClick={() => setIsMobileOpen(!isMobileOpen)} className="icon-button-dark lg:hidden">
            {isMobileOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </header>

      <aside className={`fixed inset-y-0 right-0 z-[70] flex w-[min(340px,88vw)] flex-col border-l border-white/60 bg-ivory/78 text-charcoal shadow-[-22px_0_72px_-48px_rgba(36,101,126,0.85)] backdrop-blur-3xl transition-transform duration-300 lg:hidden ${isMobileOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="border-b border-white/50 px-6 py-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-display text-[34px] font-semibold leading-none text-cherry">Digital Portfolio</p>
              <p className="mt-3 inline-flex rounded-full bg-cyan/20 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-burgundy">Academic Year {student.academicYear}</p>
            </div>
            <button type="button" aria-label="Đóng menu" onClick={() => setIsMobileOpen(false)} className="icon-button-dark"><X size={18} /></button>
          </div>
          <div className="mt-8 space-y-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-dark">
            <p className="text-charcoal">{student.name}</p>
            <p>{student.major}</p>
            <p>{student.shortUniversity}</p>
          </div>
        </div>

        <nav className="flex-1 px-4 py-5" aria-label="Mobile portfolio sections">
          {navItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = item.id === activeTab;
            return (
              <button type="button" key={item.id} onClick={() => selectTab(item.id)} className={`group relative flex w-full items-center gap-3 rounded-2xl px-4 py-4 text-left text-[11px] font-bold uppercase tracking-[0.11em] transition-all ${isActive ? 'translate-x-1 text-teal' : 'text-muted-dark hover:bg-white/50 hover:text-cherry'}`}>
                {isActive && <motion.span layoutId="sidebar-active" className="absolute inset-y-2 left-0 w-1 rounded-full bg-teal" transition={{ type: 'spring', stiffness: 420, damping: 32 }} />}
                <Icon size={17} strokeWidth={1.7} className={isActive ? 'text-teal' : 'text-muted-dark group-hover:text-cherry'} />
                <span>{String(index + 1).padStart(2, '0')} {item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="px-6 py-6">
          <div className="glass-card rounded-2xl p-5">
            <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-burgundy">Portfolio Index</p>
            <p className="mt-2 text-xs leading-5 text-muted-dark">Digital academic archive</p>
          </div>
        </div>
      </aside>

      {isMobileOpen && <button type="button" aria-label="Đóng menu" className="portfolio-mobile-overlay fixed inset-0 z-[65] bg-[#001f2a]/30 backdrop-blur-sm lg:hidden" onClick={() => setIsMobileOpen(false)} />}
    </>
  );
}
