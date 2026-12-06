/* ==========================================================================
   SeaTar · i18n-en.js
   英文词典。键名对应 HTML 中的 data-i18n / data-i18n-html / data-i18n-attr。
   只在访客切换到 EN 时由 main.js 按需加载，不影响中文首屏体积。
   缺失的键会自动回退为中文原文，所以新增中文文案时请同步在这里补一条。
   带 HTML 的条目（data-i18n-html）只允许使用站内可信标记。
   ========================================================================== */
window.SEATAR_I18N_EN = {
  /* <head> */
  'meta.title': 'SeaTar · Open technology, ferried to everyone who needs it',
  'meta.desc': 'SeaTar is a nonprofit tech collective. We open-source every project, work in the open, and share what we learn without holding anything back.',
  '404.title': 'Page not found · SeaTar',
  '404.desc': 'This ship has drifted off course. Head back to the SeaTar home page.',

  /* 通用 */
  'skip': 'Skip to main content',
  'backTop': 'Back to top',
  'cta.join': 'Join us',

  /* 提示条 */
  'notice.text': 'This site is shared under <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>',
  'notice.close': 'Dismiss notice',

  /* 导航与抽屉 */
  'nav.home': 'SeaTar home',
  'nav.label': 'Main navigation',
  'nav.about': 'About',
  'nav.projects': 'Projects',
  'nav.learn': 'Learn',
  'nav.join': 'Join',
  'nav.community': 'Community',
  'nav.github': 'SeaTar on GitHub (opens in a new window)',
  'lang.label': 'Language',
  'drawer.label': 'Site navigation',
  'drawer.close': 'Close menu',
  'drawer.nav': 'Mobile navigation',

  /* 首屏 */
  'hero.eyebrow': 'Nonprofit · Open source · Nothing held back',
  'hero.title': 'Technology as open as the <span class="hero__accent">sea</span>,<br><span class="hero__accent">ferried</span> to everyone who needs it',
  'hero.lead': 'SeaTar is a nonprofit tech collective. We open-source every project, work in the open, and share what we learn without holding anything back.',
  'hero.browse': 'Browse projects',
  'hero.license': 'Projects under GPLv3 · This site under CC BY 4.0',

  /* 数据条（JSON 加载失败时的静态兜底） */
  'stats.label': 'SeaTar at a glance',
  'stats.projects': 'Open-source projects',
  'stats.contributors': 'Contributors',
  'stats.posts': 'Technical articles',
  'stats.stars': 'GitHub stars',

  /* 关于 */
  'about.title': 'Why we built SeaTar',
  'about.lead': 'Technical knowledge is as vast as the sea, yet it often stays stuck on a few people’s hard drives. SeaTar ferries it to the people who need it. No tickets, nothing held in reserve.',
  'about.v1.title': 'Fully open source',
  'about.v1.text': 'Every project is open source under GPLv3, with design files and docs published alongside. What you see is everything. There is no hidden “pro” edition.',
  'about.v2.title': 'Nothing held back',
  'about.v2.text': 'The pitfalls we hit, the plans we scrapped, and the reasons behind each decision all go into the docs. The process is worth sharing as much as the result.',
  'about.v3.title': 'Public good first',
  'about.v3.text': 'Our projects serve nonprofit and public-interest work, not profit. If it makes one thing simpler for someone, we will keep at it.',
  'about.quote': 'Handing over what we learned, exactly as we learned it, is the only proof we have that we really learned it.',
  'about.cite': '— Everyone at SeaTar',

  /* 项目 */
  'projects.title': 'What we’re open-sourcing',
  'projects.all': 'All projects',
  'projects.lead': 'Tools, handbooks, and public-interest apps. Each one grew out of a real need, and each one is waiting for someone to pick it up.',
  'projects.filter': 'Filter projects by category',
  'projects.empty': 'No projects in these waters yet',
  'projects.propose': 'Propose a project',

  /* 技术分享 */
  'learn.title': 'Technical writing, nothing held back',
  'learn.all': 'All articles',
  'learn.lead': 'We write about work we actually did: how we chose, what failed, and the version that finally worked.',
  /* 精选文章静态兜底（posts.json 加载失败时显示） */
  'learn.fb.cat': 'Engineering',
  'learn.fb.title': 'A Lighthouse 100 static site, without a framework',
  'learn.fb.excerpt': 'We weighed every byte of our site’s HTML, CSS, and JS to see which ones were necessary and which were our own baggage.',
  'learn.fb.meta': '2026-11-28 · 14 min read',

  /* 参与 */
  'join.title': 'Four steps to come aboard',
  'join.lead': 'You don’t need to be an expert. Code, translation, design, or simply trying things out and telling us what’s awkward all count.',
  'join.s1.title': 'Get to know a project',
  'join.s1.text': 'Read the README and contributing guide to understand what problem the project solves.',
  'join.s2.title': 'Pick a task',
  'join.s2.text': 'Look for the <code>good first issue</code> label in Issues and choose one that interests you.',
  'join.s3.title': 'Contribute',
  'join.s3.text': 'Fork, make your change, and open a pull request. We reply within two days.',
  'join.s4.title': 'Become a member',
  'join.s4.text': 'Regular contributors are invited to join the organization and help plan each quarter’s roadmap.',
  'join.c1.title': 'Write code',
  'join.c1.text': 'Fix bugs, add tests, tune performance. Our stack covers TypeScript, Go, and Rust.',
  'join.c1.btn': 'See open tasks',
  'join.c2.title': 'Docs & translation',
  'join.c2.text': 'Turn cryptic instructions into plain language, or translate Chinese docs into English.',
  'join.c2.btn': 'Claim a doc',
  'join.c3.title': 'Design & outreach',
  'join.c3.text': 'Interfaces, icons, illustrations, or helping more people hear about our projects.',
  'join.c3.btn': 'Help with design',

  /* 社区 */
  'community.title': 'Our crew',
  'community.lead': 'Code is a résumé that speaks for itself. These people put their spare time into SeaTar.',
  'community.crew': 'Contributors',

  /* 结尾行动区 */
  'cta.title': 'Help us ferry technology to more people',
  'cta.lead': 'You don’t have to be fully prepared. Bring what you know today and come aboard.',
  'cta.start': 'Start contributing',
  'cta.contact': 'Contact us',
  'cta.note': 'You can also email us at <a href="mailto:hello@seatar.org">hello@seatar.org</a>',

  /* 页脚 */
  'footer.mission': 'A nonprofit tech collective, ferrying knowledge from the people who have it to the people who need it.',
  'footer.github': 'SeaTar on GitHub',
  'footer.mail': 'Email SeaTar',
  'footer.mailTip': 'Email',
  'footer.rss': 'Subscribe via RSS',
  'footer.label': 'Footer navigation',
  'footer.c1': 'Projects',
  'footer.c1.l1': 'All projects',
  'footer.c1.l2': 'Developer tools',
  'footer.c1.l3': 'Tutorials',
  'footer.c1.l4': 'Public-interest apps',
  'footer.c2': 'Get involved',
  'footer.c2.l1': 'Contributing guide',
  'footer.c2.l2': 'Open tasks',
  'footer.c2.l3': 'Code of conduct',
  'footer.c2.l4': 'Volunteer',
  'footer.c3': 'About',
  'footer.c3.l1': 'Our mission',
  'footer.c3.l2': 'Contact us',
  'footer.c3.l3': 'Brand assets',
  'footer.c3.l4': 'Site license',
  'footer.copy': '© 2026 SeaTar · This site under CC BY 4.0, our projects under GPLv3',
  'footer.host': 'Hosted on GitHub Pages · <a href="https://github.com/Seatar-org/SeaTar-Main_site/edit/main/index.html" target="_blank" rel="noopener">Edit this page on GitHub</a>',

  /* 404 */
  '404.lead': 'This ship has drifted off course',
  '404.home': 'Back to home'
};
