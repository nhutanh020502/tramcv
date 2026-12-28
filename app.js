/* ==========================================================================
   Trần Ngọc Bảo Trâm — 3D Interactive Luxury Editorial Portfolio
   ========================================================================== */

(() => {
  'use strict';

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;
  let lang = 'vi';
  let activeFilter = 'all';

  /* ------------------------------------------------------------------------
     1. RESEARCH & PUBLICATIONS DATA (PDF CV + 4 New 2026 Entries)
     ------------------------------------------------------------------------ */
  const PUBLICATIONS = [
    {
      date: '12/2026',
      categories: ['finance', 'law'],
      badges: [{ type: 'new', text: { vi: 'Mới · 2026', en: 'New · 2026' } }, { type: 'normal', text: { vi: 'Kỷ yếu', en: 'Proceedings' } }],
      title: 'Pháp luật kiến tạo phát triển trong lĩnh vực tài chính - ngân hàng: Nền tảng cho tăng trưởng xanh và bền vững của Việt Nam trong kỷ nguyên mới',
      venue: 'Hội thảo khoa học “Pháp luật và Phát triển lần thứ II” — Khoa Luật, Học viện Ngân hàng',
      detail: 'Viết bài tham luận và có bài viết được đăng trong Kỷ yếu Hội thảo khoa học “Pháp luật và Phát triển lần thứ II” với chủ đề “Pháp luật kiến tạo phát triển trong lĩnh vực tài chính - ngân hàng: Nền tảng cho tăng trưởng xanh và bền vững của Việt Nam trong kỷ nguyên mới” do Khoa Luật - Học viện Ngân hàng tổ chức.'
    },
    {
      date: '11/2026',
      categories: ['finance', 'ai', 'law'],
      badges: [{ type: 'new', text: { vi: 'Mới · 2026', en: 'New · 2026' } }, { type: 'normal', text: { vi: 'Cấp trường', en: 'University' } }],
      title: 'Kinh tế số và sự điều chỉnh của pháp luật',
      venue: 'Kỷ yếu Hội thảo Khoa học cấp Trường — Khoa Luật Kinh tế, Trường Đại học Ngân hàng TP.HCM',
      detail: 'Viết bài tham luận và có bài viết được đăng trong Kỷ yếu Hội thảo Khoa học cấp Trường “Kinh tế số và sự điều chỉnh của pháp luật” do Khoa Luật Kinh tế - Trường Đại học Ngân hàng TP.HCM tổ chức.'
    },
    {
      date: '10/2026',
      categories: ['ai', 'law'],
      badges: [{ type: 'new', text: { vi: 'Mới · 2026', en: 'New · 2026' } }, { type: 'normal', text: { vi: 'Cấp quốc gia', en: 'National' } }],
      title: 'Trí tuệ nhân tạo (AI) và những tác động đến lĩnh vực pháp luật',
      venue: 'Kỷ yếu Hội nghị Khoa học trẻ cấp Quốc gia năm 2026 — Trường Đại học Gia Định',
      detail: 'Viết bài tham luận và có bài viết được đăng trong Kỷ yếu Hội nghị Khoa học trẻ cấp Quốc gia năm 2026 “Trí tuệ nhân tạo (AI) và những tác động đến lĩnh vực pháp luật” do Trường Đại học Gia Định tổ chức.'
    },
    {
      date: '08/2026',
      categories: ['data', 'ai'],
      badges: [{ type: 'normal', text: { vi: 'Cấp quốc gia', en: 'National' } }],
      title: 'Dữ liệu cá nhân trong kỷ nguyên số, bảo vệ quyền riêng tư trước những rủi ro công nghệ',
      venue: 'Kỷ yếu Hội thảo khoa học quốc gia — Khoa Luật, Trường Đại học Hoa Sen',
      detail: 'Viết bài tham luận và có bài viết được đăng trong Kỷ yếu hội thảo khoa học quốc gia “Dữ liệu cá nhân trong kỷ nguyên số, bảo vệ quyền riêng tư trước những rủi ro công nghệ” do Khoa Luật Trường Đại học Hoa Sen tổ chức.'
    },
    {
      date: '05/2026',
      categories: ['data', 'finance', 'law'],
      badges: [{ type: 'new', text: { vi: 'Mới · 2026', en: 'New · 2026' } }, { type: 'normal', text: { vi: 'Cấp quốc gia', en: 'National' } }],
      title: 'Dịch vụ dữ liệu: Từ kinh doanh có trách nhiệm đến các chuẩn mực pháp lý hiện đại',
      venue: 'Kỷ yếu Hội thảo Khoa học Quốc gia 2026 — Khoa Luật, UEH & IPS',
      detail: 'Viết bài tham luận và có bài viết được đăng trong Kỷ yếu Hội thảo Khoa học Quốc gia 2026 “Dịch vụ dữ liệu: Từ kinh doanh có trách nhiệm đến các chuẩn mực pháp lý hiện đại” do Khoa Luật - Trường Đại học Kinh tế TP.HCM (UEH) và IPS phối hợp tổ chức.'
    },
    {
      date: '04/2026',
      categories: ['law'],
      badges: [{ type: 'normal', text: { vi: '02 bài · Cấp quốc gia', en: '2 papers · National' } }],
      title: 'Luật, Công lý và Phát triển — LJDC 2026',
      venue: 'Kỷ yếu Hội thảo khoa học quốc gia — Khoa Luật, UEF',
      detail: 'Viết bài tham luận và có 02 bài viết được đăng trong Kỷ yếu hội thảo khoa học quốc gia “Luật, Công lý và Phát triển - LJDC 2026” do Khoa Luật Trường Đại học Kinh tế - Tài chính TP.HCM (UEF) tổ chức.'
    },
    {
      date: '10/2025',
      categories: ['ai', 'law'],
      badges: [{ type: 'normal', text: { vi: '02 bài · Kỷ yếu', en: '2 papers · Proceedings' } }],
      title: 'Định Hình Tương Lai Của Trí Tuệ Nhân Tạo: Từ Công Nghệ Đến Chính Sách Và Pháp Luật',
      venue: 'Kỷ yếu Hội thảo Khoa học Trẻ 2025 — Khoa Luật, UEF',
      detail: 'Tham gia viết bài và có 02 bài viết được đăng trong Kỷ yếu Hội thảo Khoa học Trẻ 2025 “Định Hình Tương Lai Của Trí Tuệ Nhân Tạo: Từ Công Nghệ Đến Chính Sách Và Pháp Luật” do Khoa Luật Trường Đại học Kinh tế - Tài chính TP.HCM (UEF) tổ chức.'
    },
    {
      date: '04/2025',
      categories: ['data', 'law'],
      badges: [{ type: 'journal', text: { vi: 'Tạp chí khoa học', en: 'Journal Article' } }],
      title: 'Cân bằng giữa quyền tiếp cận thông tin và quyền riêng tư của người chưa thành niên phạm tội trong tố tụng hình sự - Kinh nghiệm quốc tế và gợi mở cho Việt Nam',
      venue: 'Tạp chí Giáo dục và Xã hội Số 169 (230), tháng 4/2025 (kì 2)',
      detail: 'Đồng tác giả bài viết “Cân bằng giữa quyền tiếp cận thông tin và quyền riêng tư của người chưa thành niên phạm tội trong tố tụng hình sự - Kinh nghiệm quốc tế và gợi mở cho Việt Nam” đăng trên Tạp chí Giáo dục và Xã hội Số 169 (230) tháng 4/2025 (kì 2).'
    },
    {
      date: '04/2025',
      categories: ['law'],
      badges: [{ type: 'award', text: { vi: 'Giải Ba', en: '3rd Prize' } }],
      title: 'Cuộc thi “Legal Innovations For A Sustainable Future 2025”',
      venue: 'Khoa Luật — Trường Đại học Kinh tế - Tài chính TP.HCM (UEF)',
      detail: 'Đạt Giải Ba cuộc thi “Legal Innovations For A Sustainable Future 2025” do Khoa Luật Trường Đại học Kinh tế - Tài chính TP.HCM (UEF) tổ chức.'
    },
    {
      date: '04/2025',
      categories: ['ai', 'law'],
      badges: [{ type: 'normal', text: { vi: '02 bài · Diễn đàn', en: '2 papers · Forum' } }],
      title: 'Luật tư Việt Nam trước yêu cầu thúc đẩy đổi mới sáng tạo và chuyển đổi số',
      venue: 'Kỷ yếu Diễn đàn Khoa học trẻ Luật học Mùa xuân (VSLF) 2025 — Trường ĐH Luật, ĐHQGHN',
      detail: 'Tham gia viết bài và có 02 bài viết được đăng trong Kỷ yếu Diễn đàn Khoa học trẻ Luật học Mùa xuân (VSLF) năm 2025 hội thảo chuyên đề số 2 “Luật tư Việt Nam trước yêu cầu thúc đẩy đổi mới sáng tạo và chuyển đổi số” do Trường Đại học Luật, ĐHQGHN tổ chức.'
    },
    {
      date: '03/2025',
      categories: ['law'],
      badges: [{ type: 'normal', text: { vi: 'Cấp quốc gia', en: 'National' } }],
      title: 'Luật, Công lý và Phát triển — LJDC 2025',
      venue: 'Kỷ yếu Hội thảo khoa học cấp quốc gia — Khoa Luật, UEF',
      detail: 'Viết bài tham luận và có bài viết được đăng trong Kỷ yếu hội thảo khoa học cấp quốc gia “Luật, Công lý và Phát triển - LJDC 2025” do Khoa Luật Trường Đại học Kinh tế - Tài chính TP.HCM (UEF) tổ chức.'
    },
    {
      date: '12/2024',
      categories: ['ai'],
      badges: [{ type: 'normal', text: { vi: 'Kỷ yếu', en: 'Proceedings' } }],
      title: 'Phát triển nguồn nhân lực trí tuệ nhân tạo AI',
      venue: 'Kỷ yếu Hội thảo khoa học — Trường ĐH Khoa học Tự nhiên, ĐHQG-HCM',
      detail: 'Tham gia viết bài và có bài viết được đăng trong kỷ yếu hội thảo khoa học “Phát triển nguồn nhân lực trí tuệ nhân tạo AI” do Trường Đại học Khoa học Tự nhiên, ĐHQG-HCM tổ chức.'
    },
    {
      date: '12/2024',
      categories: ['data', 'ai'],
      badges: [{ type: 'normal', text: { vi: 'Tham luận', en: 'Paper' } }],
      title: 'An ninh thông tin trong thời kỳ chuyển đổi số',
      venue: 'Hội thảo khoa học — Trường Đại học Nguyễn Tất Thành',
      detail: 'Viết bài tham luận hội thảo khoa học “An ninh thông tin trong thời kỳ chuyển đổi số” do Trường Đại học Nguyễn Tất Thành tổ chức.'
    },
    {
      date: '11/2024',
      categories: ['finance', 'law'],
      badges: [{ type: 'normal', text: { vi: 'Cấp trường', en: 'University' } }],
      title: 'Phòng chống tham nhũng trong khu vực ngoài Nhà nước',
      venue: 'Kỷ yếu Hội thảo khoa học cấp trường — Khoa Luật, Trường ĐH Đà Lạt',
      detail: 'Tham gia viết bài và có bài viết được đăng trong kỷ yếu hội thảo khoa học cấp trường “Phòng chống tham nhũng trong khu vực ngoài Nhà nước” do Khoa Luật Trường Đại học Đà Lạt tổ chức.'
    },
    {
      date: '10/2024',
      categories: ['ai', 'law'],
      badges: [{ type: 'normal', text: { vi: 'Kỷ yếu', en: 'Proceedings' } }],
      title: 'Hoàn thiện pháp luật phục vụ chuyển đổi số quốc gia: định hướng, tầm nhìn và bài học khảo cứu cho Việt Nam',
      venue: 'Mạng lưới các cơ sở đào tạo Luật tại Việt Nam',
      detail: 'Tham gia viết bài và có bài viết được đăng trong kỷ yếu hội thảo khoa học “Hoàn thiện pháp luật phục vụ chuyển đổi số quốc gia: định hướng, tầm nhìn và bài học khảo cứu cho Việt Nam” do Mạng lưới các cơ sở đào tạo Luật tại Việt Nam tổ chức.'
    },
    {
      date: '06/2024',
      categories: ['finance', 'law'],
      badges: [{ type: 'normal', text: { vi: 'Kỷ yếu', en: 'Proceedings' } }],
      title: 'Hoàn thiện pháp luật về quản trị công ty đối với ngân hàng thương mại ở Việt Nam theo thông lệ quốc tế',
      venue: 'Kỷ yếu Hội thảo khoa học — Khoa Luật, Học viện Ngân hàng',
      detail: 'Tham gia viết bài và có bài viết được đăng trong kỷ yếu hội thảo khoa học “Hoàn thiện pháp luật về quản trị công ty đối với ngân hàng thương mại ở Việt Nam theo thông lệ quốc tế” do Khoa Luật Học viện Ngân hàng tổ chức.'
    }
  ];

  const SOFT_SKILLS = {
    vi: [
      'Nghiên cứu tài liệu',
      'Khả năng viết tốt',
      'Giải quyết vấn đề',
      'Lên kế hoạch & sắp xếp',
      'Giao tiếp tốt',
      'Thuyết trình tốt',
      'Làm việc nhóm & Leader',
      'Quản lý thời gian hiệu quả'
    ],
    en: [
      'Legal & desk research',
      'Editorial & Vietnamese writing',
      'Problem solving',
      'Planning & organization',
      'Clear communication',
      'Presentation skills',
      'Teamwork & leadership',
      'Time management'
    ]
  };

  const I18N = {
    vi: {
      'nav.about': 'Giới thiệu',
      'nav.experience': 'Kinh nghiệm',
      'nav.research': 'Nghiên cứu',
      'nav.skills': 'Năng lực',
      'nav.contact': 'Liên hệ',
      'hero.kicker': 'Luật Kinh tế &amp; Nội dung số',
      'hero.role': 'Biên tập viên Tiếng Việt · Legal Content &amp; SEO',
      'hero.desc': 'Tốt nghiệp loại <strong>Xuất sắc</strong> ngành Luật kinh tế (GPA 3.68) tại UEF và hiện đang theo học chương trình <strong>Thạc sĩ</strong>. Kết hợp tư duy pháp lý chặt chẽ, nghiên cứu học thuật chuyên sâu với nghệ thuật biên tập và tối ưu nội dung số.',
      'hero.ctaResearch': 'Xem công bố nghiên cứu',
      'hero.ctaCv': 'Xem CV (PDF)',
      'hero.city': 'TP. Hồ Chí Minh',
      'hero.cap': 'Cử nhân Xuất sắc · Học viên Thạc sĩ',
      'stat.gpa': 'GPA Luật Kinh tế · Xuất sắc',
      'stat.pubs': 'Bài tham luận &amp; tạp chí (2024–2026)',
      'stat.toeic': 'Điểm chứng chỉ TOEIC',
      'stat.awardVal': 'Giải Ba',
      'stat.award': 'Legal Innovations 2025 · UEF',
      'about.title': 'Triết lý làm nghề',
      'about.p1': 'Trong kỷ nguyên số, nội dung pháp lý không chỉ cần đúng luật mà còn phải rõ ràng, chuẩn mực và chạm đến đúng nhu cầu của người đọc. Với nền tảng nghiên cứu học thuật vững vàng và kinh nghiệm thực tế trong mảng biên tập, SEO website và truyền thông mạng xã hội, tôi hướng đến việc chuyển hóa những quy định pháp lý phức tạp thành nội dung có giá trị, đáng tin cậy và giàu tính ứng dụng.',
      'pillar.1.t': 'Nghiên cứu &amp; Pháp lý',
      'pillar.1.d': 'Phân tích chính sách, dữ liệu cá nhân, AI, kinh tế số và tài chính – ngân hàng.',
      'pillar.2.t': 'Biên tập Tiếng Việt',
      'pillar.2.d': 'Ngôn từ sắc sảo, cấu trúc mạch lạc, chuẩn mực văn phong pháp lý và học thuật.',
      'pillar.3.t': 'Marketing &amp; SEO',
      'pillar.3.d': 'Quản trị fanpage, tối ưu hóa công cụ tìm kiếm (SEO) và phát triển nội dung số.',
      'exp.eyebrow': 'Hành trình nghề nghiệp',
      'exp.title': 'Kinh nghiệm làm việc',
      'exp.tag.mkt': 'Digital Marketing &amp; SEO',
      'exp.tag.legal': 'Legal Content',
      'exp.tag.edit': 'Legal Editorial',
      'exp.lo.role': 'Cộng tác viên viết bài pháp lý',
      'exp.lo.desc': 'Nghiên cứu văn bản pháp luật hiện hành, biên soạn và hiệu đính các bài viết pháp lý chuẩn xác, dễ hiểu phục vụ độc giả trực tuyến.',
      'exp.snt.role': 'Admin Fanpage, SEO Website',
      'exp.snt.desc': 'Quản trị nội dung fanpage thương hiệu, lên kế hoạch bài đăng và triển khai viết bài chuẩn SEO website nhằm gia tăng hiện diện trực tuyến và tiếp cận khách hàng tiềm năng.',
      'exp.acc.role': 'Chuyên viên Content Pháp lý',
      'exp.acc.desc': 'Nghiên cứu quy định pháp luật hiện hành, biên tập và sản xuất nội dung pháp lý chuyên sâu phục vụ độc giả doanh nghiệp và cá nhân với độ chính xác và khả năng dễ tiếp cận cao.',
      'exp.np.role': 'Biên tập viên, Cộng tác viên viết bài pháp lý',
      'exp.np.desc': 'Tham gia viết bài, hiệu đính văn phong tiếng Việt và đảm bảo tính logic, chuẩn xác thuật ngữ trong các ấn phẩm và bài phân tích pháp lý.',
      'res.eyebrow': 'Học thuật &amp; Công bố khoa học',
      'res.title': 'Kinh nghiệm nghiên cứu',
      'filter.all': 'Tất cả',
      'filter.ai': 'AI &amp; Chuyển đổi số',
      'filter.data': 'Dữ liệu &amp; Quyền riêng tư',
      'filter.finance': 'Tài chính &amp; Kinh tế',
      'filter.law': 'Pháp luật &amp; Giải thưởng',
      'skills.eyebrow': 'Chứng chỉ &amp; Kỹ năng',
      'skills.title': 'Năng lực cốt lõi',
      'skills.certTitle': 'Ngoại ngữ &amp; Chứng chỉ',
      'skills.softTitle': 'Kỹ năng chuyên môn &amp; mềm',
      'cert.toeic': 'Tiếng Anh đọc hiểu &amp; nghiên cứu tài liệu quốc tế',
      'cert.dm.t': 'Chứng chỉ tin học ứng dụng Digital Marketing',
      'cert.dm.d': 'Nội dung số, SEO &amp; quản trị kênh truyền thông',
      'cert.it.t': 'Chứng chỉ ứng dụng CNTT cơ bản',
      'cert.it.d': 'Thành thạo công cụ văn phòng &amp; biên tập',
      'contact.title': 'Kết nối &amp; <em>hợp tác</em>',
      'contact.desc': 'Sẵn sàng trao đổi về cơ hội Biên tập viên Tiếng Việt, Content Pháp lý, SEO Website hoặc cộng tác nghiên cứu học thuật.',
      'contact.copy': 'Sao chép',
      'contact.phone': 'Điện thoại',
      'contact.addr': 'Địa chỉ',
      'contact.dob': 'Ngày sinh',
      'form.name': 'Họ và tên',
      'form.msg': 'Lời nhắn',
      'form.send': 'Gửi tin nhắn',
      'footer.top': 'Lên đầu trang ↑'
    },
    en: {
      'nav.about': 'About',
      'nav.experience': 'Experience',
      'nav.research': 'Research',
      'nav.skills': 'Skills',
      'nav.contact': 'Contact',
      'hero.kicker': 'Economic Law &amp; Digital Content',
      'hero.role': 'Vietnamese Editor · Legal Content &amp; SEO',
      'hero.desc': 'Graduated with <strong>Distinction</strong> in Economic Law (GPA 3.68) from UEF and currently pursuing a <strong>Master’s degree</strong>. Blending rigorous legal research with refined editorial craft and digital content strategy.',
      'hero.ctaResearch': 'Explore publications',
      'hero.ctaCv': 'View CV (PDF)',
      'hero.city': 'Ho Chi Minh City',
      'hero.cap': 'Distinction Graduate · Master’s Candidate',
      'stat.gpa': 'Economic Law GPA · Distinction',
      'stat.pubs': 'Conference papers &amp; journal (2024–2026)',
      'stat.toeic': 'TOEIC Score',
      'stat.awardVal': '3rd Prize',
      'stat.award': 'Legal Innovations 2025 · UEF',
      'about.title': 'Editorial Philosophy',
      'about.p1': 'In the digital era, legal content must not only be accurate — it must be clear, authoritative, and genuinely useful to readers. Combining a strong academic research foundation with hands-on editorial, SEO, and social media experience, I translate complex regulations into trustworthy, accessible content.',
      'pillar.1.t': 'Legal Research',
      'pillar.1.d': 'Policy analysis, personal data, AI governance, digital economy, and banking law.',
      'pillar.2.t': 'Vietnamese Editorial',
      'pillar.2.d': 'Crisp prose, coherent structure, and disciplined legal and academic tone.',
      'pillar.3.t': 'Marketing &amp; SEO',
      'pillar.3.d': 'Fanpage management, search engine optimization, and digital content growth.',
      'exp.eyebrow': 'Career Journey',
      'exp.title': 'Work Experience',
      'exp.tag.mkt': 'Digital Marketing &amp; SEO',
      'exp.tag.legal': 'Legal Content',
      'exp.tag.edit': 'Legal Editorial',
      'exp.lo.role': 'Contributing Legal Writer',
      'exp.lo.desc': 'Researching current regulations, authoring, and editing accurate, accessible legal articles for online readers.',
      'exp.snt.role': 'Fanpage Admin &amp; Website SEO',
      'exp.snt.desc': 'Managing brand fanpage content, planning editorial calendars, and producing SEO-optimized articles to expand online visibility and reach prospective travelers.',
      'exp.acc.role': 'Legal Content Specialist',
      'exp.acc.desc': 'Researching current regulations, editing, and producing in-depth legal content for corporate and individual readers with high accuracy and clarity.',
      'exp.np.role': 'Legal Editor &amp; Contributing Writer',
      'exp.np.desc': 'Authoring and proofreading legal articles, refining Vietnamese phrasing, and maintaining strict terminological precision across publications.',
      'res.eyebrow': 'Academic Publications',
      'res.title': 'Research &amp; Papers',
      'filter.all': 'All',
      'filter.ai': 'AI &amp; Digital',
      'filter.data': 'Data &amp; Privacy',
      'filter.finance': 'Finance &amp; Economy',
      'filter.law': 'Law &amp; Awards',
      'skills.eyebrow': 'Credentials &amp; Strengths',
      'skills.title': 'Core Capabilities',
      'skills.certTitle': 'Languages &amp; Certifications',
      'skills.softTitle': 'Professional &amp; Soft Skills',
      'cert.toeic': 'English proficiency for international research',
      'cert.dm.t': 'Applied IT in Digital Marketing Certificate',
      'cert.dm.d': 'Digital content, SEO &amp; social channel management',
      'cert.it.t': 'Basic IT Application Certificate',
      'cert.it.d': 'Proficient in office &amp; editorial workflows',
      'contact.title': 'Connect &amp; <em>collaborate</em>',
      'contact.desc': 'Open to opportunities as a Vietnamese Editor, Legal Content Specialist, SEO Writer, or academic research collaborator.',
      'contact.copy': 'Copy',
      'contact.phone': 'Phone',
      'contact.addr': 'Address',
      'contact.dob': 'Date of Birth',
      'form.name': 'Full name',
      'form.msg': 'Message',
      'form.send': 'Send message',
      'footer.top': 'Back to top ↑'
    }
  };

  /* ------------------------------------------------------------------------
     2. GENTLE AMBIENT VIDEO-LIKE BACKGROUND (Visible silk waves, light rays & bokeh)
     ------------------------------------------------------------------------ */
  const ambientCanvas = document.getElementById('hero-ambient');
  if (ambientCanvas && !prefersReduced) {
    const actx = ambientCanvas.getContext('2d');
    let aw = 0, ah = 0;
    const adpr = Math.min(window.devicePixelRatio || 1, 2);

    const silkLines = [
      { base: 0.32, amp: 38, freq: 0.0028, speed: 0.00055, phase: 0.0, width: 2.2, alpha: 0.22, color: '197, 210, 215' },
      { base: 0.44, amp: 46, freq: 0.0022, speed: 0.00042, phase: 1.8, width: 1.8, alpha: 0.16, color: '244, 240, 233' },
      { base: 0.62, amp: 34, freq: 0.0031, speed: 0.00062, phase: 3.4, width: 2.0, alpha: 0.20, color: '215, 190, 159' },
      { base: 0.76, amp: 42, freq: 0.0024, speed: 0.00038, phase: 5.1, width: 1.5, alpha: 0.18, color: '197, 210, 215' }
    ];

    const orbs = [];
    const initOrbs = () => {
      orbs.length = 0;
      const count = aw < 720 ? 14 : 26;
      for (let i = 0; i < count; i++) {
        orbs.push({
          x: Math.random() * aw,
          y: Math.random() * ah,
          r: Math.random() * 44 + 14,
          vx: (Math.random() - 0.5) * 0.45,
          vy: -(Math.random() * 0.42 + 0.18),
          a: Math.random() * 0.14 + 0.07,
          warm: i % 3 === 0
        });
      }
    };

    const resizeAmbient = () => {
      aw = ambientCanvas.offsetWidth;
      ah = ambientCanvas.offsetHeight;
      ambientCanvas.width = aw * adpr;
      ambientCanvas.height = ah * adpr;
      actx.setTransform(adpr, 0, 0, adpr, 0, 0);
      initOrbs();
    };
    resizeAmbient();
    window.addEventListener('resize', resizeAmbient);

    const drawAmbient = (t) => {
      actx.clearRect(0, 0, aw, ah);

      // 1. Slow diagonal sunlit sheen sweeping softly across the hero
      const sweepX = (0.15 + (Math.sin(t * 0.00035) * 0.5 + 0.5) * 0.7) * aw;
      const beam = actx.createRadialGradient(sweepX, ah * 0.25, 0, sweepX, ah * 0.25, aw * 0.52);
      beam.addColorStop(0, 'rgba(197, 210, 215, 0.24)');
      beam.addColorStop(0.55, 'rgba(127, 155, 167, 0.10)');
      beam.addColorStop(1, 'rgba(33, 55, 68, 0)');
      actx.fillStyle = beam;
      actx.fillRect(0, 0, aw, ah);

      // Warm sand ambient corner drift
      const warmX = (0.8 - Math.sin(t * 0.00028) * 0.18) * aw;
      const warmY = (0.75 + Math.cos(t * 0.00024) * 0.15) * ah;
      const wBeam = actx.createRadialGradient(warmX, warmY, 0, warmX, warmY, aw * 0.44);
      wBeam.addColorStop(0, 'rgba(215, 190, 159, 0.22)');
      wBeam.addColorStop(1, 'rgba(33, 55, 68, 0)');
      actx.fillStyle = wBeam;
      actx.fillRect(0, 0, aw, ah);

      // 2. Smooth flowing silk wave ribbons
      for (const s of silkLines) {
        actx.beginPath();
        for (let x = 0; x <= aw; x += 12) {
          const y = ah * s.base
            + Math.sin(x * s.freq + t * s.speed + s.phase) * s.amp
            + Math.cos(x * s.freq * 0.5 - t * s.speed * 0.6) * (s.amp * 0.45);
          if (x === 0) actx.moveTo(x, y);
          else actx.lineTo(x, y);
        }
        actx.strokeStyle = `rgba(${s.color}, ${s.alpha})`;
        actx.lineWidth = s.width;
        actx.stroke();
      }

      // 3. Clearly visible gentle out-of-focus bokeh orbs floating upward
      for (const m of orbs) {
        m.x += m.vx;
        m.y += m.vy;
        if (m.y + m.r < 0) { m.y = ah + m.r; m.x = Math.random() * aw; }
        if (m.x + m.r < 0) m.x = aw + m.r;
        if (m.x - m.r > aw) m.x = -m.r;

        const mg = actx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.r);
        const rgb = m.warm ? '244, 240, 233' : '197, 210, 215';
        mg.addColorStop(0, `rgba(${rgb}, ${m.a})`);
        mg.addColorStop(0.55, `rgba(${rgb}, ${m.a * 0.45})`);
        mg.addColorStop(1, `rgba(${rgb}, 0)`);
        actx.fillStyle = mg;
        actx.beginPath();
        actx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        actx.fill();
      }

      requestAnimationFrame(drawAmbient);
    };
    requestAnimationFrame(drawAmbient);
  }

  /* ------------------------------------------------------------------------
     3. 3D PERSPECTIVE TILT (Calm, dignified — no flashing)
     ------------------------------------------------------------------------ */
  function bindTilt(el, maxDeg = 8) {
    if (isTouch || prefersReduced) return;
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      const rx = -((y / r.height) - 0.5) * maxDeg;
      const ry = ((x / r.width) - 0.5) * maxDeg;
      el.style.transform = `perspective(950px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-3px)`;
    });
    el.addEventListener('pointerleave', () => {
      el.style.transform = '';
    });
  }

  const portraitFrame = document.querySelector('.portrait-frame');
  if (portraitFrame) bindTilt(portraitFrame, 10);
  document.querySelectorAll('.exp-item').forEach((el) => bindTilt(el, 4));

  /* ------------------------------------------------------------------------
     4. RENDER PUBLICATIONS & SOFT SKILLS
     ------------------------------------------------------------------------ */
  const pubList = document.getElementById('pub-list');
  const softGrid = document.getElementById('soft-grid');

  function renderPublications() {
    const items = PUBLICATIONS.filter((p) => activeFilter === 'all' || p.categories.includes(activeFilter));
    pubList.innerHTML = items.map((p) => `
      <article class="pub-item" data-pub="${PUBLICATIONS.indexOf(p)}">
        <div>
          <div class="pub-top">
            <div class="pub-date">${p.date}</div>
            <span class="pub-arrow" aria-hidden="true">↗</span>
          </div>
          <div class="pub-badges">
            ${p.badges.map((b) => `<span class="pub-badge ${b.type}">${b.text[lang]}</span>`).join('')}
          </div>
          <h3 class="pub-title">${p.title}</h3>
        </div>
        <p class="pub-venue">${p.venue}</p>
      </article>
    `).join('');

    pubList.querySelectorAll('.pub-item').forEach((el) => {
      bindTilt(el, 7);
      el.addEventListener('click', () => openModal(PUBLICATIONS[Number(el.dataset.pub)]));
    });
  }

  function renderSoftSkills() {
    softGrid.innerHTML = SOFT_SKILLS[lang].map((s) => `<div class="soft-item">${s}</div>`).join('');
  }

  renderPublications();
  renderSoftSkills();

  document.querySelectorAll('.ftab').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.ftab').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.dataset.filter;
      renderPublications();
    });
  });

  /* ------------------------------------------------------------------------
     5. MODAL
     ------------------------------------------------------------------------ */
  const modal = document.getElementById('pub-modal');
  const modalContent = document.getElementById('modal-content');

  function openModal(p) {
    modalContent.innerHTML = `
      <div class="m-date">${p.date}</div>
      <h3 class="m-title">${p.title}</h3>
      <p class="m-desc">${p.detail}</p>
      <div class="m-org">${p.venue}</div>
    `;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.getElementById('modal-close').addEventListener('click', closeModal);
  document.getElementById('modal-bg').addEventListener('click', closeModal);
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

  /* ------------------------------------------------------------------------
     6. SCROLL LINE, STICKY HEADER, REVEAL & COUNTERS
     ------------------------------------------------------------------------ */
  const header = document.getElementById('header');
  const scrollFill = document.getElementById('scroll-fill');
  const navLinks = [...document.querySelectorAll('.nav-link')];
  const sections = navLinks.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);

  function onScroll() {
    const sy = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    scrollFill.style.width = (max > 0 ? (sy / max) * 100 : 0) + '%';
    header.classList.toggle('scrolled', sy > 30);

    let active = '';
    for (const s of sections) {
      if (sy >= s.offsetTop - 220) active = '#' + s.id;
    }
    navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === active));
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('in-view');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach((el) => obs.observe(el));

  const countObs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = Number(el.dataset.count);
      const dec = Number(el.dataset.decimals || 0);
      const start = performance.now();
      const dur = 1300;
      const step = (now) => {
        const p = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = (eased * target).toFixed(dec);
        if (p < 1) requestAnimationFrame(step);
        else el.textContent = target.toFixed(dec);
      };
      requestAnimationFrame(step);
      countObs.unobserve(el);
    });
  }, { threshold: 0.4 });
  document.querySelectorAll('[data-count]').forEach((el) => countObs.observe(el));

  /* ------------------------------------------------------------------------
     7. LANGUAGE, MOBILE DRAWER, COPY & FORM
     ------------------------------------------------------------------------ */
  document.getElementById('lang-switch').addEventListener('click', () => {
    lang = lang === 'vi' ? 'en' : 'vi';
    document.documentElement.setAttribute('lang', lang);
    document.querySelectorAll('.l-opt').forEach((el) => el.classList.toggle('active', el.dataset.l === lang));
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const val = I18N[lang][el.dataset.i18n];
      if (val !== undefined) el.innerHTML = val;
    });
    renderPublications();
    renderSoftSkills();
  });

  const burger = document.getElementById('burger');
  const drawer = document.getElementById('drawer');
  burger.addEventListener('click', () => {
    const open = drawer.classList.toggle('open');
    burger.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
    drawer.setAttribute('aria-hidden', String(!open));
  });
  document.querySelectorAll('.d-link').forEach((l) => {
    l.addEventListener('click', () => {
      drawer.classList.remove('open');
      burger.classList.remove('open');
    });
  });

  const toast = document.getElementById('toast');
  let timer = null;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(timer);
    timer = setTimeout(() => toast.classList.remove('show'), 2200);
  }

  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const val = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(val);
      } catch {
        const ta = document.createElement('textarea');
        ta.value = val;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      showToast(lang === 'vi' ? `Đã sao chép: ${val}` : `Copied: ${val}`);
    });
  });

  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const f = e.target;
      const subj = encodeURIComponent(`[Portfolio] Liên hệ từ ${f.name.value.trim()}`);
      const body = encodeURIComponent(`Từ: ${f.name.value.trim()} (${f.email.value.trim()})\n\n${f.message.value.trim()}`);
      window.open(`mailto:baotramtran127@gmail.com?subject=${subj}&body=${body}`, '_self');
      showToast(lang === 'vi' ? 'Đã mở trình gửi email.' : 'Opened your email client.');
      f.reset();
    });
  }

  document.getElementById('year').textContent = new Date().getFullYear();
})();
