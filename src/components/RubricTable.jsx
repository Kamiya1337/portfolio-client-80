import { Check, TriangleAlert } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const valid = (value) => Boolean(value && value !== 'Sẽ cập nhật sau' && value !== 'Không yêu cầu');

export default function RubricTable() {
  const { projects, rubric } = portfolioData;
  const totalMilestones = projects.length;
  const completedMilestones = projects.reduce((count, project) => count + Number(valid(project.report)), 0);
  const progressPercent = Math.round(50 + (completedMilestones / totalMilestones) * 50);
  const projectRows = projects.map((project) => {
    const reportDone = valid(project.report);
    return { id: project.id, title: `${project.title.split(':')[0]}: Minh chứng thực hiện`, standard: 'Đầy đủ file báo cáo chi tiết nội dung học tập.', complete: reportDone, action: reportDone ? 'Đã đồng bộ' : 'Cần bổ sung: File báo cáo PDF' };
  });

  return (
    <div className="scrapbook-shell min-h-screen">
      <header className="page-intro"><p className="editorial-label">Quality Standards</p><h1 className="page-title">Assessment Matrix</h1><p className="page-copy">Tiêu chí và trạng thái được giữ nguyên từ dữ liệu Portfolio; điểm sẵn sàng được tính trực tiếp từ báo cáo và minh chứng hiện có.</p></header>
      <section className="px-5 pb-20 sm:px-8 xl:px-12">
        <div className="mx-auto grid max-w-[1280px] gap-12 lg:grid-cols-[320px_1fr]">
          <aside className="space-y-10">
            <div className="glass-card relative flex aspect-square items-center justify-center rounded-[2rem] bg-white/45 p-8 text-center">
              <div>
                <span className="editorial-label">Current Readiness</span>
                <span className="mt-3 block font-display text-6xl font-semibold text-cherry">{progressPercent}%</span>
              </div>
              <span className="absolute -right-2 -top-3 font-display text-7xl text-burgundy/10">%</span>
            </div>
            <div className="soft-card p-7">
              <h2 className="editorial-label">Core Principles</h2>
              <ul className="dash-list mt-5 space-y-3 text-sm text-muted-dark">
                <li>Precision in sourcing</li>
                <li>Evidence-first evaluation</li>
                <li>Ethical academic attribution</li>
                <li>Clear visual hierarchy</li>
              </ul>
            </div>
          </aside>
          <div className="space-y-8">
            {rubric.map((row, index) => <article key={row.criteria} className="glass-card p-7 transition-all hover:-translate-y-1 hover:border-cyan/70 hover:bg-white/65"><div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between"><h3 className="font-display text-3xl font-semibold text-charcoal sm:text-4xl">{row.criteria}</h3><span className="editorial-label">Criterion {String(index + 1).padStart(2, '0')}</span></div><div className="mt-5 grid gap-5 lg:grid-cols-[1fr_170px_1fr]"><p className="text-sm italic leading-7 text-muted-dark">{row.excellent}</p><div><span className="ledger-status ledger-status-complete">{row.status}</span></div><p className="text-sm leading-7 text-muted-dark">{row.action}</p></div></article>)}
          </div>
        </div>
      </section>
      <section className="px-5 py-20 sm:px-8 xl:px-12">
        <div className="glass-card mx-auto grid max-w-[1280px] gap-12 bg-white/45 p-8 lg:grid-cols-[1fr_320px] lg:items-center lg:p-12"><div><p className="editorial-label">Portfolio Readiness</p><h2 className="mt-4 font-display text-5xl font-semibold text-charcoal">Tiến độ minh chứng thực tế</h2><p className="mt-6 max-w-2xl text-base leading-8 text-muted-dark">Đã tích hợp <strong className="text-charcoal">{completedMilestones}/{totalMilestones}</strong> mục báo cáo. Điểm số phản ánh đúng dữ liệu hiện có và không sử dụng điểm giả từ bản thiết kế tham chiếu.</p></div><div className="soft-card p-10"><p className="font-display text-7xl italic text-cherry">{progressPercent}%</p><p className="editorial-label mt-3">Calculated Score</p><div className="mt-8 border-t border-border-light/35 pt-6 text-sm text-muted-dark">Dynamic portfolio readiness</div></div></div>
      </section>
      <section className="px-5 py-20 sm:px-8 xl:px-12"><div className="mx-auto max-w-[1280px]"><p className="editorial-label">Evidence Completion</p><div className="mt-8 grid gap-5 md:grid-cols-2">{projectRows.map((row) => <article key={row.id} className="soft-card p-7 transition-all hover:-translate-y-1 hover:border-cyan/70"><div className="flex items-start justify-between gap-4"><h3 className="font-semibold">{row.title}</h3>{row.complete ? <Check size={18} className="text-teal" /> : <TriangleAlert size={18} className="text-burgundy" />}</div><p className="mt-4 text-sm leading-7 text-muted-dark">{row.standard}</p><p className={`mt-5 text-xs font-bold uppercase tracking-wider ${row.complete ? 'text-muted-dark' : 'text-cherry'}`}>{row.action}</p></article>)}</div></div></section>
    </div>
  );
}
