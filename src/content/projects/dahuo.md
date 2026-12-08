---
title: 搭火
description: 找“搭子”的社交小程序：发布活动、报名、向发起人提问、关注与私聊，配套会员、优惠券和邀请分成。2024 年上线运营，前后端均已开源。
titleEn: Dahuo
descriptionEn: "A WeChat Mini Program for finding activity partners: publish activities, sign up, ask the host questions, follow and chat, with memberships, coupons and referral earnings. Ran in 2024; client and backend are open source."
date: 2024-01-01
yearOnly: true
tags: [uni-app, Vue, Laravel, 微信小程序, 全栈]
link: https://github.com/steveqwang/DahuoBackend
repo: https://github.com/steveqwang/DahuoBackend
lang: zh
---

搭火是一款找“搭子”的社交小程序：用户发布徒步、桌游、旅行之类的活动，其他人发现、报名、向发起人提问、评论和互相关注。2024 年上线运营，服务现已停止，代码保留作参考。

## 两个仓库

| 仓库 | 内容 |
| --- | --- |
| [DahuoFrontend](https://github.com/steveqwang/DahuoFrontend) | uni-app（Vue 2 + Vuex）微信小程序，40+ 页面，按 `pagesActivity` / `pagesInfo` / `pagesProfile` / `pagesUser` 分包，控制主包体积、加快首屏 |
| [DahuoBackend](https://github.com/steveqwang/DahuoBackend) | Laravel 8 后端与 Dcat Admin 运营后台，约 50 个 REST 接口 |

## 覆盖的业务

| 领域 | 内容 |
| --- | --- |
| 活动 | 模板发布、发现与筛选、报名与退出、向发起人提问、评论、收藏、分享海报和小程序码 |
| 社交 | 关注与粉丝、个人主页、兴趣标签、基于腾讯云 IM 的私聊 |
| 变现 | 微信支付购买会员、优惠券、邀请分成与提现 |
| 信任与安全 | 阿里云内容审核（文本和图片）、手机号一键认证、用户举报 |
| 运营 | 后台管理活动、类型、Banner、用户；定时任务取消未支付订单、处理会员到期 |

## 一个结构上的选择

第三方集成（微信登录与支付、阿里云 OSS 与审核、腾讯云 IM）都收在 `app/Logic` 里，控制器不直接调用厂商 SDK。换供应商或补测试时，改动只落在这一层。
