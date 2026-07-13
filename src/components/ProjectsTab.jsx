import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import AssignmentCard from './AssignmentCard';
import AssignmentDetail from './AssignmentDetail';

export default function ProjectsTab() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [previewData, setPreviewData] = useState({ isOpen: false, url: '', type: '' });
  const { projects } = portfolioData;
  const reduceMotion = useReducedMotion();

  const openPreview = (event, url, type) => {
    event.preventDefault();
    setPreviewData({ isOpen: true, url, type });
  };
  const closePreview = () => setPreviewData({ isOpen: false, url: '', type: '' });

  if (selectedProject) return <AssignmentDetail project={selectedProject} onBack={() => setSelectedProject(null)} previewData={previewData} onPreview={openPreview} onClosePreview={closePreview} />;

  return (
    <div className="scrapbook-shell">
      <header className="page-intro relative overflow-hidden">
        <span className="bow-mark -left-5 top-24 text-[12rem] rotate-[-14deg]">06</span>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="editorial-label text-teal">Curated Work</p>
            <h1 className="page-title">Applied learning, documented with care.</h1>
          </div>
          <p className="page-copy mt-0 lg:col-span-4">Sáu bài tập học phần được trình bày như một hồ sơ học thuật, giữ nguyên báo cáo, minh chứng và liên kết tài nguyên thực tế.</p>
        </div>
      </header>
      <section className="mx-auto grid max-w-[1280px] gap-8 px-5 pb-28 sm:px-8 lg:grid-cols-3 xl:px-12">
        {projects.map((project, index) => (
          <motion.div key={project.id} initial={reduceMotion ? false : { opacity: 0, y: 36 }} whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.55, delay: index * 0.08 }} className={index % 3 === 1 ? 'lg:mt-10' : ''}>
            <AssignmentCard project={project} onSelect={setSelectedProject} compact />
          </motion.div>
        ))}
      </section>
      <section className="bg-white/25 px-5 py-20 backdrop-blur sm:px-8 xl:px-12">
        <div className="mx-auto grid max-w-[1280px] gap-10 lg:grid-cols-2 lg:items-center"><div><p className="editorial-label">Academic Standards</p><h2 className="mt-4 font-display text-5xl font-semibold text-charcoal">Evidence before decoration.</h2><p className="mt-6 max-w-xl text-base leading-8 text-muted-dark">Mỗi hồ sơ ưu tiên tính chính xác của nội dung, khả năng truy xuất tài nguyên và sự minh bạch trong quá trình thực hiện.</p></div><div className="glass-card relative p-10"><div className="tape" /><p className="editorial-label">Archive Scope</p><p className="mt-5 font-display text-8xl italic text-cherry">{String(projects.length).padStart(2, '0')}</p><p className="mt-2 text-sm text-muted-dark">documented assignments</p></div></div>
      </section>
    </div>
  );
}
