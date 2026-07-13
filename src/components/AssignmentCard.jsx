import { ArrowRight, FileText, Image as ImageIcon } from 'lucide-react';

const isAvailable = (value) => Boolean(value && value !== 'Sẽ cập nhật sau' && value !== 'Không yêu cầu');

export default function AssignmentCard({ project, onSelect, reverse = false, compact = false }) {
  if (compact) {
    return (
      <article className="glass-card scrapbook-shadow group relative flex min-h-[430px] flex-col overflow-hidden p-6 transition-all duration-500 hover:-translate-y-2 hover:border-cyan/70 hover:bg-white/65">
        <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-cyan/20 blur-2xl transition-opacity group-hover:opacity-100" />
        {project.id % 2 === 1 && <div className="tape" />}
        <div className="flex items-start justify-between gap-3">
          <span className="font-display text-4xl italic text-cherry/25">{String(project.id).padStart(2, '0')}</span>
          <span className="ledger-status ledger-status-complete">{project.status}</span>
        </div>
        <h2 className="relative mt-8 font-display text-[30px] font-semibold leading-tight text-charcoal transition-colors group-hover:text-cherry">{project.title}</h2>
        <p className="mt-5 text-sm leading-7 text-muted-dark">{project.shortDesc}</p>
        <ul className="dash-list mt-6 space-y-2 text-sm text-muted-dark">{project.skills?.slice(0, 3).map((skill) => <li key={skill}>{skill}</li>)}</ul>
        <div className="mt-auto flex items-center justify-between gap-4 border-t border-border-light/35 pt-6">
          <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted-dark">{project.chapter}</span>
          <button type="button" onClick={() => onSelect(project)} className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.14em] text-burgundy transition-all group-hover:gap-4">View Case Study <ArrowRight size={15} /></button>
        </div>
      </article>
    );
  }

  return (
    <article className="soft-card group grid gap-7 p-6 transition-all duration-500 hover:-translate-y-1 hover:border-cyan/70 hover:bg-white/70 md:grid-cols-12 md:items-center">
      <div className={`relative overflow-hidden rounded-2xl md:col-span-5 ${reverse ? 'md:order-2' : ''}`}>
        {isAvailable(project.evidenceImg) ? <img src={project.evidenceImg} alt={`Minh chứng ${project.title}`} className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-[1.04]" /> : <div className="flex aspect-[4/3] w-full items-center justify-center bg-paper text-burgundy"><ImageIcon size={30} /></div>}
        <span className="dark-label-box absolute left-4 top-4">Chapter {String(project.id).padStart(2, '0')}</span>
      </div>
      <div className={`md:col-span-7 ${reverse ? 'md:order-1 md:pr-4 md:text-right' : 'md:pl-4'}`}>
        <div className="flex items-center justify-between gap-3">
        <span className="dark-label-box">Assignment {String(project.id).padStart(2, '0')}</span>
        <span className="text-xs font-bold uppercase tracking-[0.12em] text-muted-dark">{project.chapter}</span>
      </div>
      <h2 className="mt-6 font-display text-3xl font-semibold leading-tight text-charcoal sm:text-4xl">{project.title}</h2>
      <p className="mt-4 text-[15px] leading-7 text-muted-dark">{project.shortDesc}</p>
      <ul className={`dash-list mt-6 space-y-2 text-sm text-muted-dark ${reverse ? 'md:inline-block md:text-left' : ''}`}>{project.skills?.slice(0, 3).map((skill) => <li key={skill}>{skill}</li>)}</ul>
      <div className={`mt-7 flex flex-wrap gap-3 ${reverse ? 'md:justify-end' : ''}`}>
        {isAvailable(project.report) ? <a href={project.report} target="_blank" rel="noreferrer" className="card-resource-link"><FileText size={13} /> Report</a> : <span className="card-resource-link opacity-50">Report pending</span>}
        <button type="button" onClick={() => onSelect(project)} className="button-secondary">View Case Study <ArrowRight size={16} /></button>
      </div>
      </div>
    </article>
  );
}
