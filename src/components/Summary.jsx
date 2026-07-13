import { portfolioData } from '../data/portfolioData';

const sections = [
  {
    number: '01',
    label: 'Kiến thức',
    title: 'Kiến thức & Kỹ năng đã đạt được',
    copy: `"Ban đầu, em nghĩ làm portfolio chỉ đơn giản là gom các bài đã làm rồi đưa lên một trang web cho đủ. Nhưng khi bắt tay vào làm thật, em mới nhận ra nếu chỉ để file lên thì sản phẩm nhìn khá rời rạc, người xem cũng khó thấy được quá trình học và sự thay đổi của bản thân qua từng bài.

Thông qua học phần này, em biết cách sắp xếp tài liệu có hệ thống hơn, đặt tên file rõ ràng hơn và chia nội dung theo từng bài, từng phần để dễ theo dõi. Em cũng hiểu thêm về việc tìm kiếm thông tin, chọn lọc nguồn và sử dụng AI trong học tập một cách có kiểm soát hơn. Trước đây em thường hỏi AI khá tùy hứng, nghĩ gì hỏi đó, nhưng sau phần học về prompt, em thấy nếu mình đưa đủ bối cảnh, yêu cầu và định dạng mong muốn thì kết quả nhận được sẽ sát hơn và dễ dùng hơn.

Việc làm portfolio dưới dạng website cũng giúp em luyện thêm cách trình bày một sản phẩm số. Em phải tự cân nhắc bố cục, chia nội dung, gắn link báo cáo và sắp xếp minh chứng sao cho người xem không bị rối khi đọc."`,
  },
  {
    number: '02',
    label: 'Thách thức',
    title: 'Khó khăn gặp phải',
    copy: 'Phần khó nhất với em không hẳn là viết từng báo cáo riêng lẻ, mà là ghép tất cả lại thành một sản phẩm hoàn chỉnh. Khi đưa lên web, em phải chỉnh khá nhiều thứ như bố cục, màu sắc, phần minh chứng, bảng rubric và cả cách hiển thị khi in hoặc xuất PDF. Trong quá trình làm, em có dùng AI để hỗ trợ một số phần như gợi ý giao diện, viết code và rà lại nội dung. Tuy vậy, em không bê nguyên kết quả AI tạo ra vào bài. Em vẫn phải tự chạy thử, kiểm tra lỗi, sửa những chỗ chưa đúng và thay các phần chung chung bằng thông tin thật trong quá trình làm của mình.',
  },
  {
    number: '03',
    label: 'Next Steps',
    title: 'Kế hoạch hoàn thiện',
    copy: 'Sau khi hoàn thành website, em sẽ kiểm tra lại toàn bộ các link báo cáo PDF để đảm bảo từng file mở đúng nội dung của từng bài. Với những bài không có sản phẩm riêng ngoài báo cáo, em sẽ ghi rõ rằng phần sản phẩm và minh chứng đã được trình bày trong file báo cáo, thay vì tạo thêm link hoặc thêm nội dung không có thật. Em cũng sẽ kiểm tra lại bản PDF xuất từ portfolio để chắc chắn khi nộp lên hệ thống thì nội dung không bị thiếu, lỗi font hoặc mất bố cục.',
  },
];

export default function Summary() {
  const { student } = portfolioData;
  return (
    <div className="scrapbook-shell min-h-screen">
      <header className="relative px-5 pb-16 pt-28 sm:px-8 xl:px-12 xl:pt-36"><span className="bow-mark -left-6 top-24 text-[14rem] rotate-[-15deg]">05</span><div className="mx-auto grid max-w-[1280px] gap-10 md:grid-cols-12 md:items-end"><div className="md:col-span-7"><p className="editorial-label">Archive {student.academicYear}</p><h1 className="mt-5 max-w-4xl font-display text-[clamp(4rem,8vw,7rem)] font-semibold leading-[0.9] text-charcoal">Tổng kết &amp;<br /><span className="italic text-cherry">Suy ngẫm</span></h1></div><p className="max-w-sm text-base leading-8 text-muted-dark md:col-span-5 md:justify-self-end md:text-right">Nhìn lại hành trình học tập, những khó khăn đã trải qua và cam kết hoàn thiện Portfolio một cách trung thực.</p></div></header>
      <main className="mx-auto grid max-w-[1280px] gap-12 px-5 pb-28 sm:px-8 xl:grid-cols-12 xl:px-12">
        <div className="space-y-16 xl:col-span-7">
          <section className="glass-card relative overflow-hidden p-8">
            <span className="absolute -left-2 -top-8 font-display text-9xl text-cherry/10">”</span>
            <p className="relative z-10 font-display text-3xl italic leading-relaxed text-burgundy">"The capacity to reflect is the foundation of growth. This portfolio isn't just a record of what happened; it's a map of how the mind changed."</p>
            <p className="editorial-label mt-6">Portfolio Foreword</p>
          </section>
          {sections.map((section) => <section key={section.number} className="grid gap-6 border-t border-white/70 pt-10 md:grid-cols-[80px_1fr]"><span className="font-display text-4xl italic text-cherry">{section.number}</span><div><p className="editorial-label">{section.label}</p><h2 className="mt-3 font-display text-4xl font-semibold text-charcoal">{section.title}</h2><p className="mt-7 whitespace-pre-line text-base leading-8 text-charcoal">{section.copy}</p></div></section>)}</div>
        <aside className="xl:col-span-5">
          <div className="sticky top-28">
            <div className="glass-card relative rotate-2 p-4"><div className="tape" /><img src="/avatar-dinh-thai-son.jpg" alt={student.name} className="aspect-[3/4] w-full rounded-[1.25rem] object-cover" /><p className="mt-5 text-center text-sm italic text-muted-dark">Fig. 1.1 - The Synthetic Matrix of Evidence</p></div>
            <div className="mt-10 flex flex-wrap gap-3">
              <span className="ledger-status ledger-status-complete">Synthesis</span>
              <span className="ledger-status bg-blush/60 text-burgundy">Criticality</span>
              <span className="ledger-status bg-rose/40 text-burgundy">Evolution</span>
            </div>
            <div className="soft-card mt-10 p-8">
              <h3 className="font-display text-3xl font-semibold text-teal">Key Takeaway</h3>
              <p className="mt-5 text-sm leading-7 text-muted-dark">True scholarship is found in the margins: the spaces between defined subjects where interdisciplinary insights thrive.</p>
            </div>
            <p className="mt-5 text-right font-display text-xl italic text-burgundy">— Portfolio by {student.name}, {student.academicYear}</p>
          </div>
        </aside>
        <section className="glass-card bg-white/45 p-8 text-charcoal sm:p-12 xl:col-span-12"><p className="editorial-label">Academic Integrity</p><h2 className="mt-4 font-display text-4xl font-semibold text-charcoal">Cam kết Liêm chính Học thuật</h2><p className="mt-7 whitespace-pre-line text-base italic leading-8 text-muted-dark">{`Em, Hoàng Thị Nhật Ánh, cam kết rằng các báo cáo và nội dung trong portfolio này phản ánh đúng quá trình học tập và thực hành của bản thân. Trong quá trình làm, em có sử dụng AI như một công cụ hỗ trợ, chủ yếu để gợi ý cách trình bày, hỗ trợ sửa code và kiểm tra lại một số phần nội dung.

Với em, AI có thể giúp tiết kiệm thời gian và gợi ý hướng làm, nhưng không thể thay thế hoàn toàn việc tự học và tự làm bài. Em không tạo minh chứng giả, không ghi những sản phẩm không có thật và không cố tình trình bày sai quá trình thực hiện các bài tập của mình.

Em cảm ơn thầy cô đã dành thời gian xem portfolio này.`}</p><div className="mt-10 border-t border-border-light/40 pt-6"><p className="editorial-label">Student</p><p className="mt-2 font-display text-3xl italic text-cherry">{student.name}</p></div></section>
      </main>
    </div>
  );
}
