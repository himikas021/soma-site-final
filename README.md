# Soma (ソマティック・ケアプラットフォーム)

B2B workplace somatic wellness & mental health web application.

**Live demo:** https://soma-site.himika-s021.workers.dev

Soma helps companies care for their employees' minds and bodies through music and short micro-movements that calm the nervous system. This site introduces Soma to HR teams and employers, and explains the program to employees.

## Tech stack

- **Next.js 14** (App Router, static export)
- **React 18**
- **Tailwind CSS**
- **Framer Motion** for scroll and page animations
- **Cloudflare Workers** for hosting

## Project structure

```
app/          Pages (App Router)
  (marketing)/  Public site: home, concept, features, for-you, employers, app, demo, resources
  dashboard/    Employer dashboard (demo data)
  login/        Login screen (front-end only)
components/   Reusable UI sections (header, footer, hero, FAQ, pricing, animations…)
lib/          Site-wide settings (URL, SEO metadata, routes)
public/       Images, videos, brand logos
```

## Design & development workflow

- **Design (my own work):** I led all UX research, information architecture, wireframes, the mascot and brand identity, and the UI design.
- **Scaffolding (AI-assisted):** I used Claude Code to generate the initial Next.js / Tailwind CSS structure from my designs.
- **Refinement (hands-on in code):** I inspected and customized the layout, spacing, animations and responsive behavior directly in code to match my design intent.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

Deploy: `npm run deploy` (builds the static site into `out/` and uploads it to Cloudflare Workers).

---

## 日本語の概要

**Soma** は、音楽と小さな体の動き（マイクロムーブメント）で社員の心と体を整える、企業向けのソマティック・ケアのサービスです。このリポジトリは、Soma を企業の人事担当者や社員に紹介する Web サイトのコードです。

- **公開中のサイト：** https://soma-site.himika-s021.workers.dev
- **デザイン：** UX リサーチ、情報設計、ワイヤーフレーム、マスコット・ブランド、UI デザインはすべて自分で担当しました。
- **開発：** AI（Claude Code）で Next.js と Tailwind CSS の土台を作り、レイアウト・余白・アニメーション・スマホ表示は自分でコードを直接調整しました。
