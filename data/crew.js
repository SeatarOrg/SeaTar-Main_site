/* ==========================================================================
   同船的人：首页「同船的人」区块的成员头像墙

   怎么改：
   · 增加成员：在 members 列表里加一行，格式和已有的一样：
       { name: '显示的名字', github: 'GitHub用户名' },
     填了 github，头像会自动使用这个人的 GitHub 头像，点头像跳到他的主页。
   · 删除成员：删掉对应那一行。
   · 调整顺序：整行剪切粘贴，排在前面的先显示。

   字段说明：
     name     鼠标悬停在头像上时显示的名字              （必填）
     github   GitHub 用户名，不是网址，例如 'octocat'    （推荐填写）
     avatar   自定义头像图片路径，例如 'assets/avatars/xxx.png'。
              不填时用 GitHub 头像；两者都没有或图片加载失败，显示名字的第一个字。

   头像墙最多显示 24 格（桌面端两行）。成员超过 24 人，或下面的 total 大于成员数时，
   最后一格会显示「+N」，点击跳到 moreLink。

   注意：引号、逗号、冒号、花括号这些「格式符号」必须是英文半角的 ' , : { }，
   不能写成中文的 ‘ ’ ， ：。名字本身可以是中文。每行末尾要有逗号。
   改完后头像墙变成空白，多半是格式写错了：按 F12 打开浏览器控制台，红字会指出出错的行号。
   在 GitHub 网页上修改：打开本文件 → 点右上角铅笔图标 → 改完点 Commit changes，
   一两分钟后网站自动更新。
   ========================================================================== */

window.SEATAR_CREW = {

  /* 贡献者总人数。写 0 表示就按下面列出的成员数计算。
     建议和 data/stats.js 里「贡献者」的数字保持一致 */
  total: 86,

  /* 点「+N」时跳转的地址 */
  moreLink: 'https://github.com/Seatar-org/SeaTar-Main_site/graphs/contributors',

  /* 成员列表。下面是示例成员（头像为本地占位图），请换成真实成员 */
  members: [
    { name: '林海',     avatar: 'assets/avatars/lin-hai.svg' },
    { name: '陈渡',     avatar: 'assets/avatars/chen-du.svg' },
    { name: '周野',     avatar: 'assets/avatars/zhou-ye.svg' },
    { name: '吴星',     avatar: 'assets/avatars/wu-xing.svg' },
    { name: 'Yuki T.',  avatar: 'assets/avatars/yuki-t.svg' },
    { name: '黄山',     avatar: 'assets/avatars/huang-shan.svg' },
    { name: '赵岚',     avatar: 'assets/avatars/zhao-lan.svg' },
    { name: 'Sora K.',  avatar: 'assets/avatars/sora-k.svg' },
    { name: '刘川',     avatar: 'assets/avatars/liu-chuan.svg' },
    { name: '郑墨',     avatar: 'assets/avatars/zheng-mo.svg' },
    { name: '何青',     avatar: 'assets/avatars/he-qing.svg' },
    { name: 'Mira P.',  avatar: 'assets/avatars/mira-p.svg' },
    { name: '孙羽',     avatar: 'assets/avatars/sun-yu.svg' },
    { name: '唐帆',     avatar: 'assets/avatars/tang-fan.svg' },
    { name: 'Elias R.', avatar: 'assets/avatars/elias-r.svg' },
    { name: '冯雅',     avatar: 'assets/avatars/feng-ya.svg' },
    { name: '许宁',     avatar: 'assets/avatars/xu-ning.svg' },
    { name: 'Rana D.',  avatar: 'assets/avatars/rana-d.svg' },
    { name: '曹明',     avatar: 'assets/avatars/cao-ming.svg' },
    { name: '邓溪',     avatar: 'assets/avatars/deng-xi.svg' },
    { name: 'Kai W.',   avatar: 'assets/avatars/kai-w.svg' },
    { name: '谢远',     avatar: 'assets/avatars/xie-yuan.svg' },
    { name: '韩波',     avatar: 'assets/avatars/han-bo.svg' },

    // 真实成员的写法（去掉这一行开头的 // 就会生效）：
    // { name: '海渡 SeaTar', github: 'Seatar-org' },
  ],

};
