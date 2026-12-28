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
     2. GENTLE AMBIENT VIDEO-LIKE BACKGROUND (Slow silk waves & soft bokeh)
     ------------------------------------------------------------------------ */
  const ambientCanvas = document.getElementById('hero-ambient');
  if (ambientCanvas && !prefersReduced) {
    const actx = ambientCanvas.getContext('2d');
    let aw = 0, ah = 0;
    const adpr = Math.min(window.devicePixelRatio || 1, 2);

    const waves = [
      { cx: 0.18, cy: 0.25, rx: 0.42, ry: 0.55, sx: 0.00018, sy: 0.00014, phase: 0.0, color: 'rgba(127, 155, 167, 0.28)' },
      { cx: 0.78, cy: 0.30, rx: 0.40, ry: 0.52, sx: 0.00013, sy: 0.00017, phase: 2.1, color: 'rgba(197, 210, 215, 0.16)' },
      { cx: 0.52, cy: 0.82, rx: 0.46, ry: 0.44, sx: 0.00015, sy: 0.00012, phase: 4.0, color: 'rgba(176, 137, 104, 0.18)' }
    ];

    const motes = [];
    const initMotes = () => {
      motes.length = 0;
      const count = aw < 720 ? 18 : 30;
      for (let i = 0; i < count; i++) {
        motes.push({
          x: Math.random() * aw,
          y: Math.random() * ah,
          r: Math.random() * 26 + 10,
          vx: (Math.random() - 0.5) * 0.14,
          vy: -(Math.random() * 0.12 + 0.04),
          a: Math.random() * 0.055 + 0.02,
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
      initMotes();
    };
    resizeAmbient();
    window.addEventListener('resize', resizeAmbient);

    const drawAmbient = (t) => {
      actx.clearRect(0, 0, aw, ah);

      // Slow drifting light curtains (silk-gradient loop)
      for (const wv of waves) {
        const x = (wv.cx + Math.sin(t * wv.sx + wv.phase) * 0.11) * aw;
        const y = (wv.cy + Math.cos(t * wv.sy + wv.phase) * 0.09) * ah;
        const rad = Math.max(aw * wv.rx, ah * wv.ry);
        const g = actx.createRadialGradient(x, y, 0, x, y, rad);
        g.addColorStop(0, wv.color);
        g.addColorStop(1, 'rgba(33, 55, 68, 0)');
        actx.fillStyle = g;
        actx.fillRect(0, 0, aw, ah);
      }

      // Soft out-of-focus bokeh drifting gently upward
      for (const m of motes) {
        m.x += m.vx;
        m.y += m.vy;
        if (m.y + m.r < 0) { m.y = ah + m.r; m.x = Math.random() * aw; }
        if (m.x + m.r < 0) m.x = aw + m.r;
        if (m.x - m.r > aw) m.x = -m.r;

        const mg = actx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.r);
        const rgb = m.warm ? '244, 240, 233' : '197, 210, 215';
        mg.addColorStop(0, `rgba(${rgb}, ${m.a})`);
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

  document.getElementById('contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = e.target;
    const subj = encodeURIComponent(`[Portfolio] Liên hệ từ ${f.name.value.trim()}`);
    const body = encodeURIComponent(`Từ: ${f.name.value.trim()} (${f.email.value.trim()})\n\n${f.message.value.trim()}`);
    window.open(`mailto:baotramtran127@gmail.com?subject=${subj}&body=${body}`, '_self');
    showToast(lang === 'vi' ? 'Đã mở trình gửi email.' : 'Opened your email client.');
    f.reset();
  });

  document.getElementById('year').textContent = new Date().getFullYear();
})();
