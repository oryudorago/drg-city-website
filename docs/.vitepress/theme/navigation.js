import {data} from './pages.data.js'

export const groups = [...new Set(data.map(p => p.group))]
export function entries(group, cards = false) {
  const items = []
  for (const page of data) {
    if (page.group !== group || (cards && !page.summary)) continue
    if (!page.folder) {
      items.push(page)
      continue
    }
    let folder = items.find(item => item.children && item.title === page.folder)
    if (!folder) {
      folder = { title: page.folder, icon: page.icon, children: [] }
      items.push(folder)
    }
    folder.children.push(page)
  }
  return items
}
