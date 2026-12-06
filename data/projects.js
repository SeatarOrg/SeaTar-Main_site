/* ==========================================================================
   开源项目：首页「我们正在开源的东西」区块的项目卡片

   怎么改：
   · 修改项目：直接改对应项目里单引号 '' 中的文字。
   · 增加项目：复制文件最下方「新项目模板」里从 { 到 }, 的整段，
     粘贴到 window.SEATAR_PROJECTS = [ 下面任意位置，再填写内容。
   · 删除项目：把这个项目从 { 到 }, 整段删掉。
   · 调整顺序：整段剪切粘贴。首页最多显示前 6 个项目。

   字段说明：
     name        项目名称                             （必填）
     summary     一两句话简介，页面上最多显示 3 行      （必填）
     category    分类，例如 '开发工具'、'教程资料'、'公益应用'、'设计资源'。
                 页面上的筛选按钮会根据这里出现过的分类自动生成，不用另外设置。
     tags        技术标签，最多显示 3 个，例如 ['Python', 'Vue']
     status      状态，只能填：'招募中'、'开发中'、'稳定版'、'已完成'、'已归档'
     repo        GitHub 仓库地址，点卡片会跳到这里       （必填）
     license     开源协议，不写默认为 'GPL-3.0'
     stars       Star 数，可写 '1.2k' 或 1200，不写则不显示
     forks       Fork 数，写法同上
     icon        卡片左上角图标，可选：
                 'ferry' 船  'wave' 波浪  'lighthouse' 灯塔  'star-4' 星星
                 'book-open' 书  'anchor' 锚  'code' 代码  'pen-tool' 钢笔  'users' 人群
     *_en        英文版内容（name_en、summary_en、category_en、tags_en），
                 不写的话英文版会显示中文。

   注意：
     · 引号、逗号、冒号、方括号这些「格式符号」必须是英文半角的 ' , : [ ]，
       不能写成中文的 ‘ ’ ， ： 【 】。引号里面的文字可以随意用中文标点。
     · 每个项目的 } 后面要有逗号。
     · 英文文字里如果有撇号（如 don't），写成 don\'t，或者像下面 Orbit 的 summary_en 那样整句改用双引号。
     · 改完后项目区显示「加载失败」，多半是格式写错了：按 F12 打开浏览器控制台，红字会指出出错的行号。
   在 GitHub 网页上修改：打开本文件 → 点右上角铅笔图标 → 改完点 Commit changes，
   一两分钟后网站自动更新。
   ========================================================================== */

window.SEATAR_PROJECTS = [

  {
    name:        '渡口 CLI',
    name_en:     'Ferry CLI',
    summary:     '把团队里反复粘贴的脚本收进一条命令：初始化、构建、发布、回滚，全部离线可用，不依赖任何云服务。',
    summary_en:  'One command for the scripts your team keeps pasting around: init, build, release, and roll back. Works fully offline, no cloud services required.',
    category:    '开发工具',
    category_en: 'Developer tools',
    tags:        ['TypeScript', 'Node.js', 'Rust'],
    status:      '招募中',
    repo:        'https://github.com/Seatar-org/ferry-cli',
    stars:       '1.2k',
    forks:       86,
    icon:        'ferry',
  },

  {
    name:        '潮汐 Tide',
    name_en:     'Tide',
    summary:     '本地服务编排器，一条 YAML 描述端口、依赖与启动顺序，适合同时维护七八个微服务的前端团队。',
    summary_en:  'A local service orchestrator. One YAML file describes ports, dependencies, and start order, for front-end teams juggling seven or eight microservices.',
    category:    '开发工具',
    category_en: 'Developer tools',
    tags:        ['Go', 'YAML', 'CLI'],
    status:      '稳定版',
    repo:        'https://github.com/Seatar-org/tide',
    stars:       876,
    forks:       54,
    icon:        'wave',
  },

  {
    name:        '海图手册',
    name_en:     'Sea Chart Handbook',
    summary:     '从零到上线的工程实践手册，覆盖环境搭建、代码评审、发布与值班，每一章都配有可运行的示例仓库。',
    summary_en:  'An engineering handbook from zero to production: environment setup, code review, releases, and on-call. Every chapter comes with a runnable example repo.',
    category:    '教程资料',
    category_en: 'Tutorials',
    tags:        ['Markdown', '教程', '工程实践'],
    tags_en:     ['Markdown', 'Tutorial', 'Engineering'],
    status:      '已完成',
    repo:        'https://github.com/Seatar-org/chart',
    stars:       '2.3k',
    forks:       168,
    icon:        'book-open',
  },

  {
    name:        '灯塔 Beacon',
    name_en:     'Beacon',
    summary:     '为乡村学校做的离线课程资源站，一台旧电脑就能跑起来，断网也能浏览全部课程与练习题。',
    summary_en:  'An offline course library for rural schools. It runs on one old computer, and every lesson and exercise stays available without internet.',
    category:    '公益应用',
    category_en: 'Public-interest apps',
    tags:        ['Vue', 'PWA', '离线优先'],
    tags_en:     ['Vue', 'PWA', 'Offline-first'],
    status:      '招募中',
    repo:        'https://github.com/Seatar-org/beacon',
    stars:       642,
    forks:       41,
    icon:        'lighthouse',
  },

  {
    name:        '星轨设计系统',
    name_en:     'Orbit Design System',
    summary:     '基于本站美术规范实现的开源设计系统：颜色、字阶、间距与组件状态全部 Token 化，可直接接入业务项目。',
    summary_en:  "An open-source design system built from this site's design spec. Colors, type scale, spacing, and component states are all tokens you can drop into a product.",
    category:    '设计资源',
    category_en: 'Design resources',
    tags:        ['Figma', 'CSS', 'Design Token'],
    status:      '已完成',
    repo:        'https://github.com/Seatar-org/orbit',
    stars:       '1.5k',
    forks:       97,
    icon:        'star-4',
  },

  {
    name:        '浮标 Buoy',
    name_en:     'Buoy',
    summary:     '公益求助信息聚合平台，把散落在各个群里的求助整理成可检索的条目，并跟踪每一条的进展。',
    summary_en:  'Collects help requests scattered across group chats into searchable entries and tracks the progress of each one.',
    category:    '公益应用',
    category_en: 'Public-interest apps',
    tags:        ['React', 'PostgreSQL', '公益'],
    tags_en:     ['React', 'PostgreSQL', 'Nonprofit'],
    status:      '开发中',
    repo:        'https://github.com/Seatar-org/buoy',
    stars:       418,
    forks:       33,
    icon:        'anchor',
  },

];

/* --------------------------------------------------------------------------
   新项目模板：复制下面 { 到 }, 的整段，粘贴到上面的列表里，去掉每行开头的 //

  // {
  //   name:        '项目名称',
  //   name_en:     'Project name',
  //   summary:     '一两句话说明这个项目解决什么问题。',
  //   summary_en:  'One or two sentences about what this project does.',
  //   category:    '开发工具',
  //   category_en: 'Developer tools',
  //   tags:        ['Python', 'Vue'],
  //   status:      '开发中',
  //   repo:        'https://github.com/Seatar-org/仓库名',
  //   stars:       0,
  //   forks:       0,
  //   icon:        'code',
  // },
   -------------------------------------------------------------------------- */
