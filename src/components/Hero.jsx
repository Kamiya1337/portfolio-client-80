import { ArrowRight, FileCheck2 } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

export default function Hero({ student, setActiveTab }) {
  const reduceMotion = useReducedMotion();
  const words = ['Academic', 'Portfolio'];

  return (
    <section className="relative overflow-hidden px-5 pb-24 pt-28 sm:px-8 md:pt-36 xl:px-12 xl:pb-32">
      <span className="bow-mark left-[2vw] top-24 text-[12rem] rotate-[-10deg] sm:text-[18rem]">90</span>
      <div className="absolute right-[2%] top-20 h-80 w-80 rounded-full bg-cyan/25 blur-3xl" />
      <div className="absolute bottom-14 left-[28%] h-72 w-72 rounded-full bg-blush/50 blur-3xl" />
      <div className="mx-auto max-w-[1280px]">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-center">
          <motion.div initial={reduceMotion ? false : { opacity: 0, y: 24 }} animate={reduceMotion ? undefined : { opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: 'easeOut' }} className="min-w-0 lg:col-span-7">
            <p className="editorial-label inline-flex rounded-full border border-white/70 bg-white/45 px-4 py-2 shadow-sm backdrop-blur-xl">Academic Year {student.academicYear}</p>
            <p className="mt-10 font-display text-[clamp(3.5rem,7vw,6rem)] font-semibold leading-none text-cherry/10">Portfolio</p>
            <h1 className="-mt-5 max-w-4xl font-display text-[clamp(3.5rem,13vw,8.25rem)] font-semibold leading-[0.9] text-charcoal text-balance">
              {words.map((word, index) => (
                <motion.span
                  key={word}
                  className="mr-5 inline-block"
                  initial={reduceMotion ? false : { opacity: 0, y: 26 }}
                  animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.12 + index * 0.12, ease: 'easeOut' }}
                >
                  {word}
                </motion.span>
              ))}
            </h1>
            <div className="mt-10 max-w-2xl">
              <h2 className="max-w-[20rem] font-display text-3xl leading-tight text-charcoal sm:max-w-full sm:text-5xl">English Language &amp; Culture Learning Portfolio</h2>
              <p className="mt-5 max-w-[20rem] text-[17px] leading-8 text-muted-dark sm:max-w-2xl">Portfolio môn Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo.</p>
            </div>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <motion.button whileHover={reduceMotion ? undefined : { y: -2 }} whileTap={reduceMotion ? undefined : { scale: 0.98 }} type="button" onClick={() => setActiveTab('projects')} className="button-primary w-full max-w-[20rem] sm:w-auto">Mục bài tập <ArrowRight size={16} /></motion.button>
              <motion.button whileHover={reduceMotion ? undefined : { y: -2 }} whileTap={reduceMotion ? undefined : { scale: 0.98 }} type="button" onClick={() => setActiveTab('evidence')} className="button-secondary w-full max-w-[20rem] sm:w-auto">Minh chứng <FileCheck2 size={16} /></motion.button>
            </div>
          </motion.div>

          <motion.aside initial={reduceMotion ? false : { opacity: 0, rotate: 2, y: 26 }} animate={reduceMotion ? undefined : { opacity: 1, rotate: -2, y: 0 }} transition={{ duration: 0.85, delay: 0.18, ease: 'easeOut' }} className="relative glass-card scrapbook-shadow p-4 lg:col-span-5 lg:translate-y-8">
            <div className="absolute -left-5 top-1/3 z-10 flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-full border-4 border-white/80 bg-cyan/45 text-burgundy shadow-[0_20px_46px_-24px_rgba(0,103,125,0.75)] sm:-left-8 sm:h-20 sm:w-20">
              <FileCheck2 size={26} strokeWidth={1.6} />
            </div>
            <div className="tape" />
            <img
              src="/avatar-dinh-thai-son.jpg"
              alt="Hoàng Thị Nhật Ánh portfolio owner"
              className="aspect-[4/5] w-full rounded-[1.25rem] object-cover object-center shadow-[inset_0_0_0_1px_rgba(255,255,255,0.55)] transition duration-700 hover:scale-[1.015]"
            />
            <div className="p-3 sm:p-5">
              <p className="editorial-label mt-3">Portfolio Owner</p>
              <h2 className="mt-2 font-display text-4xl font-semibold text-cherry">{student.name}</h2>
            <dl className="mt-8 space-y-6 border-t border-border-light/45 pt-6">
              <div><dt className="editorial-label">Major</dt><dd className="mt-2 text-sm font-bold leading-6 text-charcoal">{student.major}</dd></div>
              <div><dt className="editorial-label">Institution</dt><dd className="mt-2 text-sm font-bold">{student.shortUniversity}</dd><dd className="mt-1 text-xs leading-5 text-muted-dark">{student.university}</dd></div>
            </dl>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
