import { Block } from '../types'

/**
 * Converts a block tree into a semantic HTML string.
 */
export function blocksToHtml(blocks: Block[]): string {
  return blocks.map(block => blockToHtml(block)).join('\n')
}

function blockToHtml(block: Block): string {
  const { type, props, children } = block
  const style = `margin-top: ${props.marginTop || '0'}; margin-bottom: ${props.marginBottom || '20px'};`

  switch (type) {
    case 'text':
      return `<div style="${style} font-size: ${props.fontSize || '16px'}; color: ${props.color || '#000'}; text-align: ${props.textAlign || 'left'};">${props.content || ''}</div>`
    
    case 'rich_text':
      // Sample multi-lingual handling: picking 'en' for global output or joining
      const html = typeof props.content === 'object' ? (props.content['en'] || Object.values(props.content)[0] || '') : (props.content || '')
      return `<div style="${style}">${html}</div>`

    case 'image':
      return `<div style="${style} text-align: center;"><img src="${props.url || ''}" alt="${props.alt || ''}" style="max-width: 100%; border-radius: ${props.borderRadius || '0'};" /></div>`

    case 'columns':
      const gap = props.gap || '20px'
      const colHtml = (children || []).map((col, i) => {
        const width = props.layout?.[i] || (100 / (children?.length || 1))
        return `<div style="flex: ${width}; padding: 0 ${parseInt(gap)/2}px;">${blockToHtml(col)}</div>`
      }).join('')
      return `<div style="${style} display: flex; gap: ${gap}; margin-left: -${parseInt(gap)/2}px; margin-right: -${parseInt(gap)/2}px;">${colHtml}</div>`

    case 'spacer':
      return `<div style="height: ${props.height || '32px'};"></div>`

    case 'html':
      return props.code || ''

    case 'button':
      return `<div style="${style} text-align: center;"><a href="${props.url || '#'}" style="display: inline-block; padding: ${props.padding || '10px 20px'}; background: ${props.variant === 'primary' ? '#3b82f6' : '#e2e8f0'}; color: ${props.variant === 'primary' ? '#fff' : '#000'}; border-radius: 3px; text-decoration: none;">${props.text || 'Button'}</a></div>`

    default:
      return `<!-- Block type ${type} not fully implemented in serializer -->`
  }
}

/**
 * Note: htmlToBlocks is significantly more complex (requires a full HTML parser).
 * For now, we provide a placeholder or a very basic implementation.
 */
export function htmlToBlocks(html: string): Block[] {
  // Real implementation would parse HTML tags and map back to blocks
  // For this headless version, we might store blocks separately in JSON.
  return []
}
