const escapeHtml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

const stripCodeBlocks = (value: string) => value.replace(/```[\s\S]*?```/g, '').replace(/^(?: {4}|\t).*$/gm, '')

const stripImages = (value: string) => value.replace(/!\[[^\]]*\]\([^)]+\)/g, '')

const renderInlineMarkdown = (value: string) => {
  let html = escapeHtml(value)
  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_match, text, url) => {
    if (/^\s*javascript:/i.test(url)) return text
    return `<a href="${url}" target="_blank" rel="noreferrer">${text}</a>`
  })
  html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  html = html.replace(/\*([^*]+)\*/g, '<em>$1</em>')
  return html
}

const isUnorderedItem = (line: string) => /^\s*[-*]\s+/.test(line)
const isOrderedItem = (line: string) => /^\s*\d+\.\s+/.test(line)

export const renderPostMarkdown = (contents: string) => {
  const source = stripImages(stripCodeBlocks(contents ?? ''))
  const lines = source.split('\n')
  const html: string[] = []
  let listType: 'ul' | 'ol' | null = null

  const closeList = () => {
    if (listType) {
      html.push(listType === 'ul' ? '</ul>' : '</ol>')
      listType = null
    }
  }

  for (const line of lines) {
    if (isUnorderedItem(line)) {
      if (listType !== 'ul') {
        closeList()
        html.push('<ul>')
        listType = 'ul'
      }
      html.push(`<li>${renderInlineMarkdown(line.replace(/^\s*[-*]\s+/, ''))}</li>`)
      continue
    }

    if (isOrderedItem(line)) {
      closeList()
      const matched = line.match(/^\s*(\d+\.)\s+(.*)$/)
      const marker = matched?.[1] ?? '1.'
      const item = matched?.[2] ?? ''
      html.push(`<p>${escapeHtml(marker)} ${renderInlineMarkdown(item)}</p>`)
      continue
    }

    closeList()

    if (/^###\s+/.test(line)) {
      html.push(`<h3>${renderInlineMarkdown(line.replace(/^###\s+/, ''))}</h3>`)
    } // ::
    else if (/^##\s+/.test(line)) {
      html.push(`<h2>${renderInlineMarkdown(line.replace(/^##\s+/, ''))}</h2>`)
    } // ::
    else if (/^#\s+/.test(line)) {
      html.push(`<h1>${renderInlineMarkdown(line.replace(/^#\s+/, ''))}</h1>`)
    } // ::
    else if (line.trim() === '') {
      html.push('<br />')
    } // ::
    else {
      html.push(`<p>${renderInlineMarkdown(line)}</p>`)
    }
  }

  closeList()
  return html.join('')
}

export const renderListPreviewMarkdown = (contents: string) => {
  const source = stripImages(stripCodeBlocks(contents ?? ''))
  const lines = source.split('\n')
  const html: string[] = []
  let listType: 'ul' | 'ol' | null = null

  const closeList = () => {
    if (listType) {
      html.push(listType === 'ul' ? '</ul>' : '</ol>')
      listType = null
    }
  }

  for (const line of lines) {
    if (isUnorderedItem(line)) {
      if (listType !== 'ul') {
        closeList()
        html.push('<ul>')
        listType = 'ul'
      }
      html.push(`<li>${escapeHtml(line.replace(/^\s*[-*]\s+/, ''))}</li>`)
      continue
    }

    if (isOrderedItem(line)) {
      closeList()
      html.push(`<p>${escapeHtml(line.trim())}</p>`)
      continue
    }

    closeList()

    if (/^###\s+/.test(line) || /^##\s+/.test(line) || /^#\s+/.test(line)) {
      html.push(`<p>${escapeHtml(line.replace(/^#{1,3}\s+/, ''))}</p>`)
    } // ::
    else {
      html.push(`<p>${escapeHtml(line)}</p>`)
    }
  }

  closeList()
  return html.join('')
}

export const formatPostDate = (value: Date | string) => {
  const date = new Date(value)
  const yy = String(date.getFullYear()).slice(-2)
  const mm = String(date.getMonth() + 1).padStart(2, '0')
  const dd = String(date.getDate()).padStart(2, '0')
  const hh = String(date.getHours()).padStart(2, '0')
  const mi = String(date.getMinutes()).padStart(2, '0')
  return `${yy}.${mm}.${dd} ${hh}:${mi}`
}

export const formatCommentDate = (value: Date | string) => {
  const date = new Date(value)
  const yyyy = date.getFullYear()
  const mm = String(date.getMonth() + 1).padStart(2, '0')
  const dd = String(date.getDate()).padStart(2, '0')
  const hh = String(date.getHours()).padStart(2, '0')
  const mi = String(date.getMinutes()).padStart(2, '0')
  const ss = String(date.getSeconds()).padStart(2, '0')
  return `${yyyy}.${mm}.${dd} ${hh}:${mi}:${ss}`
}

export const displayUserName = (userName: string | null, userId: string) => userName || userId
