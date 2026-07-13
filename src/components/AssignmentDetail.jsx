import { ArrowLeft, ExternalLink, FileText, X } from 'lucide-react';

function EvidenceItem({ icon: Icon, label, value, type, onPreview }) {
  const isPending = !value || value === 'Sẽ cập nhật sau';
  const isNotRequired = value === 'Không yêu cầu';
  return (
    <div className="soft-card flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 p-6 min-h-24 w-full">
      <div className="flex items-center gap-4">
        <div className="p-3 bg-cherry/10 rounded-xl text-cherry">
          <Icon size={24} />
        </div>
        <div>
          <p className="text-sm font-bold text-charcoal uppercase tracking-wider">{label}</p>
          <p className="text-xs text-muted-dark mt-1">Định dạng tài liệu • {type.toUpperCase()}</p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        {isPending && <span className="status-muted">Sẽ cập nhật sau</span>}
        {isNotRequired && <span className="status-muted">Không yêu cầu</span>}
        {!isPending && !isNotRequired && (
          <a 
            href={value} 
            onClick={(event) => onPreview(event, value, type)} 
            className="button-secondary whitespace-nowrap"
          >
            Xem {type === 'pdf' ? 'báo cáo' : 'hình ảnh'} <ExternalLink size={14} />
          </a>
        )}
      </div>
    </div>
  );
}

export default function AssignmentDetail({ project, onBack, previewData, onPreview, onClosePreview }) {
  return (
    <div className="scrapbook-shell min-h-screen px-5 pb-20 pt-28 sm:px-8 xl:px-12 xl:pb-28 xl:pt-32">
      {previewData.isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-md p-3 sm:p-6" role="dialog" aria-modal="true" aria-label="Xem trước minh chứng">
          <div className="flex h-[90vh] w-full max-w-6xl flex-col rounded-[1.75rem] border border-white/70 bg-ivory shadow-2xl">
            <div className="flex items-center justify-between border-b border-border-light/35 px-5 py-4"><div><p className="editorial-label">Preview</p><h3 className="mt-1 font-display text-2xl font-semibold text-cherry">{previewData.type === 'pdf' ? 'Báo cáo PDF' : 'Ảnh minh chứng'}</h3></div><div className="flex items-center gap-2"><a href={previewData.url} target="_blank" rel="noreferrer" className="button-secondary">Mở thẻ mới</a><button type="button" aria-label="Đóng xem trước" onClick={onClosePreview} className="icon-button-dark"><X size={18} /></button></div></div>
            <div className="flex min-h-0 flex-1 items-center justify-center overflow-auto bg-paper p-4">{previewData.type === 'pdf' ? <iframe src={previewData.url} title="PDF Preview" className="h-full w-full border-0 bg-white" /> : <img src={previewData.url} alt="Minh chứng" className="max-h-full max-w-full object-contain" />}</div>
          </div>
        </div>
      )}

      <button type="button" onClick={onBack} className="button-secondary"><ArrowLeft size={17} /> Quay lại danh sách</button>
      <article className="glass-card mx-auto mt-8 max-w-[1280px] overflow-hidden">
        <header className="relative grid gap-8 border-b border-white/60 p-7 lg:grid-cols-12 lg:p-12">
          <div className="absolute right-8 top-8 h-40 w-40 rounded-full bg-cyan/20 blur-3xl" />
          <div className="lg:col-span-3"><p className="editorial-label">Assignment {String(project.id).padStart(2, '0')}</p><p className="mt-2 text-sm text-muted-dark">{project.chapter}</p></div>
          <div className="lg:col-span-8"><h1 className="font-display text-[clamp(3rem,6vw,5.8rem)] font-semibold leading-[0.95] text-charcoal">{project.title}</h1><p className="mt-6 max-w-3xl text-base leading-8 text-muted-dark">{project.shortDesc}</p></div>
        </header>
        <div className="grid gap-px bg-white/45 lg:grid-cols-2"><section className="bg-white/35 p-7 backdrop-blur lg:p-10"><p className="editorial-label">Mục tiêu nhiệm vụ</p><p className="mt-5 text-base leading-8">{project.target}</p></section><section className="bg-white/35 p-7 backdrop-blur lg:p-10"><p className="editorial-label">Kỹ năng áp dụng</p><p className="mt-5 font-display text-2xl italic leading-9 text-cherry">{project.skills?.join(', ')}</p></section></div>
        <section className="border-t border-white/60 p-7 lg:p-12"><p className="editorial-label">Quá trình thực hiện</p><p className="mt-6 max-w-4xl text-base leading-8">{project.process}</p></section>
        <section className="border-t border-white/60 p-7 lg:p-12"><p className="editorial-label mb-5">Sản phẩm & Minh chứng</p><div className="mt-5 w-full"><EvidenceItem icon={FileText} label="Báo cáo (PDF/Word)" value={project.report} type="pdf" onPreview={onPreview} /></div></section>
      </article>
    </div>
  );
}
