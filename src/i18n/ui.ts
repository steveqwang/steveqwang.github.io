// Interface text (navigation, buttons, empty states) in both languages.
import { T } from '../data/profile';

export const ui = {
  nav: {
    blog: T('Writing', '文章'),
    projects: T('Projects', '作品'),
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
  blog: {
    title: T('Writing', '文章'),
    intro: T('Technical notes on agents, backends and infrastructure — and essays on everything else.', '关于 Agent、后端与基础设施的技术笔记，以及其他一切的随笔。'),
    all: T('All', '全部'),
    tech: T('Tech', '技术'),
    essays: T('Essays', '随笔'),
    tags: T('Tags', '标签'),
    taggedWith: T('Tagged', '标签'),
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
    posts: T('Nothing published yet — the first piece is on its way.', '还没有发布文章，第一篇正在路上。'),
    projects: T('The first project is on its way.', '第一个作品正在路上。'),
    soon: T('coming soon', '即将发布'),
  },
  notFound: {
    title: T('Page not found', '页面不存在'),
    body: T('This page doesn’t exist, or it moved.', '这个页面不存在，或者已经搬走了。'),
    home: T('Back home', '回到首页'),
  },
  switchLang: T('中文', 'EN'),
};

export const categories = {
  tech: ui.blog.tech,
  essays: ui.blog.essays,
} as const;
export type Category = keyof typeof categories;
