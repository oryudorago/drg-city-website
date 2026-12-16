import { createContentLoader } from 'vitepress'
export default createContentLoader('**/*.md', {
  includeSrc: true,
  transform(pages) {
    return pages.map(({url,frontmatter:f,src}) => ({
      url, ...f, body: src.replace(/^---[\s\S]*?\n---/, '').replace(/<!--[\s\S]*?-->/g,'').replace(/[#*>]/g,'').trim()
    })).sort((a,b) => a.order-b.order)
  }
})
