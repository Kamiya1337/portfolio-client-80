import { useState } from 'react';
import { Check, Maximize2, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

function isComplete(value) {
  return Boolean(value && value !== 'Sẽ cập nhật sau' && value !== 'Không yêu cầu');
}

export default function EvidenceTable() {
  const { projects } = portfolioData;
  const [previewData, setPreviewData] = useState({ isOpen: false, url: '', type: '' });
  const completed = projects.filter((project) => isComplete(project.report)).length;

  const openPreview = (event, url, type) => {
    event.preventDefault();
    setPreviewData({ isOpen: true, url, type });
  };
  const renderEvidenceLink = (value, label, type) => {
    if (!value || value === 'Sẽ cập nhật sau') return <span className="ledger-status">Đang chờ</span>;
    if (value === 'Không yêu cầu') return <span className="ledger-status">Không yêu cầu</span>;
    return <a href={value} target="_blank" rel="noreferrer" onClick={(event) => openPreview(event, value, type)} className="ledger-link">{label}<Maximize2 size={13} /></a>;
  };
  const renderStatusBadge = (project) => {
    const complete = isComplete(project.report);
    return complete ? <span className="ledger-status ledger-status-complete"><Check size={12} /> Đã nộp</span> : <span className="ledger-status">Thiếu minh chứng</span>;
  };

  return (
    <div className="scrapbook-shell min-h-screen">
      {previewData.isOpen && <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-md p-3 sm:p-6" role="dialog" aria-modal="true" aria-label="Xem trước minh chứng"><div className="flex h-[90vh] w-full max-w-6xl flex-col rounded-[1.75rem] border border-white/70 bg-ivory shadow-2xl"><div className="flex items-center justify-between border-b border-border-light/35 px-5 py-4"><div><p className="editorial-label">Evidence Preview</p><h3 className="mt-1 font-display text-2xl font-semibold text-cherry">{previewData.type === 'pdf' ? 'Báo cáo PDF' : 'Ảnh minh chứng'}</h3></div><div className="flex gap-2"><a href={previewData.url} target="_blank" rel="noreferrer" className="button-secondary">Mở thẻ mới</a><button type="button" aria-label="Đóng xem trước" onClick={() => setPreviewData({ isOpen: false, url: '', type: '' })} className="icon-button-dark"><X size={18} /></button></div></div><div className="flex min-h-0 flex-1 items-center justify-center overflow-auto bg-paper p-4">{previewData.type === 'pdf' ? <iframe src={previewData.url} title="PDF Preview" className="h-full w-full border-0 bg-white" /> : <img src={previewData.url} alt="Minh chứng" className="max-h-full max-w-full object-contain" />}</div></div></div>}
      <header className="page-intro relative overflow-hidden"><span className="bow-mark right-2 top-24 text-[13rem]">12</span><p className="editorial-label">Section Archive</p><div className="grid gap-8 lg:grid-cols-12 lg:items-end"><div className="lg:col-span-9"><h1 className="page-title">A curated archive of academic milestones.</h1><p className="page-copy">Bảng tổng hợp giữ nguyên báo cáo và trạng thái thực tế của từng bài tập.</p></div><div className="glass-card relative p-6 lg:col-span-3"><div className="tape" /><p className="editorial-label">Completed Files</p><p className="mt-3 font-display text-5xl font-semibold text-cherry">{completed}/{projects.length}</p></div></div></header>
      <section className="px-5 pb-28 sm:px-8 xl:px-12">
        <div className="mx-auto grid max-w-[1280px] gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <article className="glass-card p-5">
              <div className="relative overflow-hidden rounded-2xl">
                <img src={projects[0]?.evidenceImg} alt="Primary evidence" className="aspect-[3/2] w-full object-cover grayscale-[0.12]" />
              </div>
              <h2 className="mt-7 font-display text-4xl font-semibold text-charcoal">Primary Evidence Board</h2>
              <p className="mt-3 text-sm leading-7 text-muted-dark">Tất cả báo cáo được đọc trực tiếp từ dữ liệu bài tập hiện có.</p>
              <div className="mt-6 flex flex-wrap gap-3">{renderEvidenceLink(projects[0]?.report, 'Report', 'pdf')}</div>
            </article>
          </div>
          <div className="lg:col-span-4">
            <div className="space-y-4">
              <h2 className="font-display text-4xl font-semibold text-charcoal">Submission Log</h2>
              {projects.map((project, index) => <article key={project.id} className={`soft-card p-5 transition-all hover:-translate-y-1 hover:border-cyan/70 ${index % 2 === 0 ? 'bg-white/55' : 'bg-cyan/10'}`}><div className="flex items-start justify-between gap-4"><div><p className="editorial-label">0{project.id}. {project.chapter}</p><h3 className="mt-2 font-display text-xl font-semibold text-charcoal">{project.title}</h3></div>{renderStatusBadge(project)}</div><div className="mt-4 flex flex-wrap gap-2">{renderEvidenceLink(project.report, 'PDF', 'pdf')}</div></article>)}
            </div>
          </div>
        </div>
        <div className="mx-auto mt-12 grid max-w-[1280px] gap-5 md:grid-cols-3"><div className="glass-card p-8 md:col-span-2"><p className="editorial-label">Integrity Check</p><h2 className="mt-5 font-display text-4xl font-semibold text-charcoal">Submission Accuracy</h2><p className="mt-5 max-w-xl text-sm leading-7 text-muted-dark">Mỗi trạng thái được tính trực tiếp từ dữ liệu báo cáo và hình ảnh minh chứng hiện có.</p><p className="mt-10 font-display text-7xl italic text-cherry">{Math.round((completed / projects.length) * 100)}%</p></div><div className="soft-card p-8"><p className="editorial-label">Archive Health</p><p className="mt-10 font-display text-6xl italic text-cherry">{projects.length}</p><p className="mt-2 text-xs uppercase tracking-widest text-muted-dark">assignment records</p></div></div>
      </section>
    </div>
  );
}
