import { defineConfig } from 'vitepress'
const base = process.env.PAGES_BUILD === 'true' ? '/drg-city-website/' : (process.env.SITE_BASE || '/')

export default defineConfig({
  title: 'DRG City',
  description: 'DRG City 公式ルール・プレイヤーガイド',
  lang: 'ja-JP',
  base,
  head: [['link',{rel:'icon',type:'image/png',href:base+'DRG_City_logo.png'}]],
  appearance: false,
  markdown: { headers: { level: [2,3] } }
})
