'use strict';
(() => {
  const entries = [
    ['.skip',['انتقل إلى المحتوى']],
    ['#navigation a',['نبذة عني','المهارات','المشاريع','الشهادات','تواصل معي']],
    ['.hero-copy > .eyebrow',['علوم الحاسب | جامعة شقراء']],
    ['.hero h1',['محمد<br><span>اليوسف.</span>']],
    ['.hero .intro',['أتعلّم بفضول.<br>وأبني بهدف.']],
    ['.hero-description',['طالب علوم حاسب أستكشف الذكاء الاصطناعي والبرمجة والأمن السيبراني، وأطوّر مهاراتي من خلال المشاريع.']],
    ['.hero-actions .primary',['استكشف مشاريعي']],
    ['#print-cv',['طباعة السيرة الذاتية']],
    ['.portrait-caption > span',['محمد اليوسف']],
    ['.portrait-caption > small',['طالب علوم حاسب']],
    ['.facts strong',['علوم الحاسب','جامعة شقراء','المستوى الخامس','١١ شهادة']],
    ['.facts > div > span',['التخصص','التعليم','المستوى الدراسي الحالي','Cisco | IBM SkillsBuild | Red Hat']],
    ['#about .eyebrow',['نبذة عني']],
    ['#about h2',['الفضول بداية كل تعلّم']],
    ['.about-text > p',['أنا محمد، طالب علوم حاسب في جامعة شقراء، وأدرس حاليًا في المستوى الخامس.','تشمل مجالات تعلّمي الذكاء الاصطناعي والبرمجة بلغة Python وتطوير الويب وإدارة أنظمة Linux والأمن السيبراني. أعمل على تطوير هذه الأساسيات من خلال الدراسة الجامعية والمشاريع التطبيقية والشهادات الموثّقة.']],
    ['.education h3',['جامعة شقراء']],
    ['.education p',['علوم الحاسب | طالب حاليًا | المستوى الخامس']],
    ['#skills .eyebrow',['مجالات تعلّمي']],
    ['#skills h2',['مهارات تقنية تتطوّر باستمرار.']],
    ['#skills .section-heading > p',['مجالات أتعلمها من خلال مقرراتي الدراسية وشهاداتي الرقمية.']],
    ['.skill-card h3',['البرمجة وتطوير الويب','الذكاء الاصطناعي','الأنظمة والأمن السيبراني']],
    ['.skill-card > p',['تعلّم أساسيات البرمجة وبناء صفحات الويب.','استكشاف مفاهيم الذكاء الاصطناعي وتطبيقاته واستخدامه المسؤول.','بناء فهم للأنظمة الآمنة وعمليات الأمن السيبراني.']],
    ['.skill-card:nth-child(2) .tags span',['أساسيات الذكاء الاصطناعي','أخلاقيات الذكاء الاصطناعي','مفاهيم تعلّم الآلة']],
    ['.skill-card:nth-child(3) .tags span',['Linux','أمن الشبكات','أمن السحابة','الاستجابة للحوادث','إدارة الثغرات']],
    ['#projects .eyebrow',['مشاريعي الحالية']],
    ['#projects h2',['أفكار تتحوّل إلى مشاريع.']],
    ['#projects .section-heading > p',['لمحة مختصرة عمّا أعمل عليه.']],
    ['.project-category',['الذكاء الاصطناعي','تعلّم الآلة','تطبيق مكتبي']],
    ['.project-copy h3',['منصة ذكاء اصطناعي','كشف روابط التصيّد','PulsePC']],
    ['.project-copy > p:last-child',['مشروع منصة ذكاء اصطناعي أعمل على تطويرها.','مشروع جامعي يقارن نماذج تعلّم الآلة لكشف التصيّد، مع فاحص روابط تفاعلي. <a class="text-link" href="https://mohammed-ab-alyousef.github.io/phishing-lab/" target="_blank" rel="noopener noreferrer">جرّب المشروع</a>','تطبيق يعرض أداء الجهاز أثناء اللعب، مع تخصيص ألوان المؤشرات وترتيبها أفقيًا أو عموديًا وتسجيل الجلسات. <a class="text-link" href="https://github.com/Mohammed-ab-alyousef/PulsePC" target="_blank" rel="noopener noreferrer">عرض المشروع على GitHub</a>']],
    ['.project-status',['قيد التطوير','متاح للتجربة','الإصدار 1.1']],
    ['#credentials .eyebrow',['تعلّم موثّق']],
    ['#credentials h2',['شهادات تعكس رحلتي.']],
    ['#credentials .section-heading > p',['١١ شارة رقمية من Cisco وIBM SkillsBuild وRed Hat، مع رابط للتحقق من كل شهادة.']],
    ['[data-filter="All"]',['الكل <span>11</span>']],
    ['.credential-footer p',['اطّلع على جميع شهاداتي في ملفي على Credly.']],
    ['.credential-footer a',['عرض ملف Credly']],
    ['#contact .eyebrow',['تواصل معي']],
    ['#contact h2',['كل فرصة تبدأ<br>بتواصل.']],
    ['#contact > div > p:last-child',['حساباتي وأعمالي وشهاداتي الموثّقة في مكان واحد.']],
    ['.contact-links a > span',['الملف المهني','الأكواد والمشاريع','التعلّم الموثّق']],
    ['.footer > a:last-child',['العودة للأعلى']]
  ];
  const targets = entries.flatMap(([selector,values]) => [...document.querySelectorAll(selector)].map((node,i) => ({node,en:node.innerHTML,ar:values[i]})));
  const badgeTitles = ['أساسيات الذكاء الاصطناعي مع IBM SkillsBuild','أساسيات HTML','البرمجة بلغة Python مع Red Hat (AD141 - RHA) — الإصدار 9.0','إدارة أنظمة Red Hat — المستوى الأول (RH124 - RHA) — الإصدار 10','أساسيات الذكاء الاصطناعي','أمن السحابة','الاستجابة للحوادث والتحليل الجنائي للأنظمة','عمليات الأمن وإدارتها','أمن الأنظمة والشبكات','إدارة الثغرات','الحوكمة والمخاطر والامتثال وخصوصية البيانات'];
  const cards = [...document.querySelectorAll('.credential')].map((card,i) => {
    const title = card.querySelector('h3'),date=card.querySelector('.credential-year'),link=card.querySelector('a');
    const original=document.createElement('p'); original.className='credential-original';original.lang='en';original.dir='ltr';original.textContent=title.textContent;original.hidden=true;title.after(original);
    return {title,date,link,original,en:title.textContent,enDate:date.textContent,ar:badgeTitles[i]};
  });
  const languageButton = document.querySelector('#language-toggle');
  const menuButton = document.querySelector('.menu-toggle');
  const filterStatus = document.querySelector('#filter-status');
  let language = 'en';
  const announceFilter = () => {
    const count = [...document.querySelectorAll('.credential')].filter(c=>!c.hidden).length;
    filterStatus.textContent = language === 'ar' ? `عرض ${count.toLocaleString('ar-SA')} شهادة.` : `Showing ${count} credentials.`;
  };
  function applyLanguage(next,save = true) {
    language = next === 'ar' ? 'ar' : 'en';
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    targets.forEach(t => { if(t.ar !== undefined) t.node.innerHTML = t[language]; });
    cards.forEach(c => {
      c.title.textContent = language === 'ar' ? c.ar : c.en;
      c.original.hidden = language !== 'ar';
      c.date.textContent = language === 'ar' ? c.enDate.replace('Nov','نوفمبر').replace('Jun','يونيو').replace('May','مايو').replace('Jul','يوليو') : c.enDate;
      c.link.textContent = language === 'ar' ? 'التحقق من الشهادة' : 'Verify credential';
      c.link.setAttribute('aria-label',language === 'ar' ? `التحقق من ${c.ar} على Credly` : `Verify ${c.en} on Credly`);
    });
    document.title = language === 'ar' ? 'محمد اليوسف | السيرة الذاتية' : 'Mohammed Alyousef | Personal CV';
    document.querySelector('meta[name="description"]').content = language === 'ar' ? 'محمد اليوسف، طالب علوم حاسب بجامعة شقراء. تعرّف على مهاراتي وشهاداتي ومشاريعي الحالية.' : 'Mohammed Alyousef — Computer Science student at Shaqra University. Explore my skills, learning credentials, and current projects.';
    document.querySelector('.portrait-photo').alt = language === 'ar' ? 'محمد اليوسف' : 'Mohammed Alyousef';
    document.querySelector('.wordmark').setAttribute('aria-label',language === 'ar' ? 'محمد اليوسف — الصفحة الرئيسية' : 'Mohammed Alyousef home');
    document.querySelector('#navigation').setAttribute('aria-label',language === 'ar' ? 'التنقل الرئيسي' : 'Main navigation');
    document.querySelector('.filters').setAttribute('aria-label',language === 'ar' ? 'تصفية الشهادات حسب الجهة' : 'Filter credentials by issuer');
    menuButton.setAttribute('aria-label',language === 'ar' ? 'فتح قائمة التنقل أو إغلاقها' : 'Toggle navigation');
    languageButton.textContent = language === 'ar' ? 'English' : 'العربية';
    languageButton.lang = language === 'ar' ? 'en' : 'ar';
    languageButton.setAttribute('aria-label',language === 'ar' ? 'Switch to English' : 'التبديل إلى العربية');
    document.querySelector('.footer p').innerHTML = `© <span id="year">${new Date().getFullYear()}</span> ${language === 'ar' ? 'محمد اليوسف' : 'Mohammed Alyousef'}`;
    announceFilter();
    if(save) {try {localStorage.setItem('cv-language',language);}catch { /* Language switching also works without storage. */ }}
  }
  languageButton.addEventListener('click',()=>applyLanguage(language === 'ar' ? 'en' : 'ar'));
  document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',announceFilter));
  try {language = localStorage.getItem('cv-language') === 'ar' ? 'ar' : 'en';}catch { /* Default to English. */ }
  applyLanguage(language,false);
})();
