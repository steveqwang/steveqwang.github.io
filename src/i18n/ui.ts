// Interface text (navigation, buttons, empty states) in both languages.
import { T } from '../data/profile';

export const ui = {
  nav: {
    tech: T('Tech', '技术'),
    invest: T('Investing', '投资'),
    life: T('Life', '生活'),
    blog: T('Writing', '文章'),
    projects: T('Projects', '作品'),
    library: T('Library', '书架'),
    travel: T('Travel', '旅行'),
    about: T('About', '关于'),
    contact: T('Contact', '联系'),
    resume: T('Resume', '简历'),
  },
  home: {
    latest: T('Latest writing', '最新文章'),
    allPosts: T('All writing', '全部文章'),
    featured: T('Selected projects', '精选作品'),
    allProjects: T('All projects', '全部作品'),
    moreAbout: T('More about me', '更多关于我'),
  },
  stream: {
    title: T('Everything, newest first', '全部内容，按时间倒序'),
    all: T('All', '全部'),
    filter: T('Filter by topic', '按主题筛选'),
    kinds: {
      tech: T('Article', '文章'),
      essays: T('Essay', '随笔'),
      invest: T('Investing', '投资'),
      project: T('Project', '作品'),
      map: T('Learning map', '学习地图'),
    },
    inZh: T('In Chinese', '中文'),
    inEn: T('In English', '英文'),
    empty: T('Nothing under this topic yet.', '这个主题下还没有内容。'),
  },
  toc: T('On this page', '本文目录'),
  // The three areas of the site: /tech/, /invest/, /life/.
  areas: {
    tech: {
      title: T('Tech', '技术'),
      intro: T('Distributed systems, agents, LLMs and the engineering under them, as notes, maps and projects.', '分布式、Agent、大模型，以及它们底下的工程地基：笔记、学习地图和项目。'),
      projects: T('Projects', '项目'),
      knowledge: T('Knowledge map', '知识体系'),
      writing: T('Latest writing', '最近写的'),
      shelf: T('Bookshelf', '技术书架'),
    },
    invest: {
      title: T('Investing', '投资'),
      intro: T('What I hold, the methods behind it, and the books that shaped them.', '我持有什么、背后的方法，以及塑造这些方法的书。'),
      holdings: T('Portfolio', '持仓'),
      writing: T('Writing', '文章'),
      noWriting: T('No investing posts yet. My book notes are below.', '投资文章还在准备，下面先是读书笔记。'),
      shelf: T('Book notes', '读书笔记'),
    },
    life: {
      title: T('Life', '生活'),
      intro: T('Essays, trips, and the books that shaped how I live.', '随笔、旅行，以及影响我怎么生活的书。'),
      essays: T('Essays', '随笔'),
      travel: T('Travel', '旅行'),
      films: T('Favourite films', '最爱的片子'),
      shelf: T('Bookshelf', '书架'),
    },
    recent: T('Recently updated', '最近更新'),
  },
  blog: {
    title: T('Writing', '文章'),
    intro: T('Technical notes on agents, backends and infrastructure — and essays on everything else.', '关于 Agent、后端与基础设施的技术笔记，以及其他一切的随笔。'),
    all: T('All', '全部'),
    tech: T('Tech', '技术'),
    essays: T('Essays', '随笔'),
    tags: T('Tags', '标签'),
    taggedWith: T('Everything filed under this tag.', '这个标签下的全部文章。'),
    back: T('All writing', '全部文章'),
    min: T('min read', '分钟'),
    updated: T('Updated', '更新于'),
  },
  projects: {
    title: T('Projects', '作品'),
    intro: T('Things I’ve built — demos, tools and interactive pages.', '我做的东西：demo、工具和交互页面。'),
    open: T('Open full screen', '全屏打开'),
    visit: T('Visit', '访问'),
    source: T('Source', '源码'),
    wip: T('In progress', '进行中'),
    back: T('All projects', '全部作品'),
    mobileHint: T('Best viewed full screen on a phone.', '手机上建议全屏打开。'),
  },
  empty: {
    posts: T('Nothing published here yet.', '这里还没有发布内容。'),
    projects: T('The first project, an interactive Garnet learning roadmap, is in progress.', '第一个作品是 Garnet 学习路线交互页面，正在制作中。'),
    soon: T('In progress', '正在准备'),
  },
  notFound: {
    title: T('Page not found', '页面不存在'),
    body: T('This page doesn’t exist, or it moved.', '这个页面不存在，或者已经搬走了。'),
    home: T('Back home', '回到首页'),
  },
  topic: {
    map: T('Learning map', '学习地图'),
    articles: T('Articles', '文章'),
    notes: T('Notes', '笔记'),
    projects: T('Projects', '相关作品'),
    noMap: T('The learning map for this topic is being moved over from my notes.', '这个主题的学习地图正在从笔记里整理过来。'),
    all: T('All topics', '全部主题'),
    updated: T('Updated', '更新于'),
  },
  library: {
    title: T('Library', '书架'),
    intro: T('Books, articles, talks and podcasts worth coming back to, with what each one taught me.', '值得反复回看的书、文章、视频和播客，以及每一份给我的启发。'),
    shelves: {
      life: T('Life & growth', '人生与成长'),
      tech: T('Tech & AI', '技术与 AI'),
      investing: T('Investing & business', '投资与商业'),
      other: T('Other', '其他'),
    },
    kinds: {
      book: T('Book', '书'), video: T('Video', '视频'), podcast: T('Podcast', '播客'), article: T('Article', '文章'), essay: T('Essay', '随笔'),
    },
    open: T('Source', '原文'),
    empty: T('The shelf is being moved over from my notes.', '书架正在从笔记里整理过来。'),
  },
  travel: {
    title: T('Travel', '旅行'),
    intro: T('Places I’ve been and places I’m planning to go.', '去过的地方，和计划要去的地方。'),
    visited: T('Visited', '去过'),
    planned: T('Planned', '计划中'),
    empty: T('The travel log is being moved over from my notes.', '旅行记录正在从笔记里整理过来。'),
  },
  switchLang: T('中文', 'EN'),
};

export const categories = {
  tech: ui.blog.tech,
  essays: ui.blog.essays,
  invest: T('Investing', '投资'),
} as const;
export type Category = keyof typeof categories;
