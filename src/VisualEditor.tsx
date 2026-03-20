import React, { useState, useCallback, useMemo } from 'react'
import { VisualEditorProps, Block, BlockType, EditorResult } from './types'
import { Palette } from './components/Palette'
import { Canvas } from './components/Canvas'
import { PropertiesPanel } from './components/PropertiesPanel'
import { IframePreview } from './components/IframePreview'
import { blocksToHtml } from './utils/serialize'
import { BLOCK_DEFINITIONS } from './blocks/registry'
import { Eye, Code as CodeIcon, Laptop, Smartphone, Tablet, Save } from 'lucide-react'

const CSS_VARS = `
  :where([data-tuskun-visual-editor]) {
    --color-brand: #3b82f6;
    --color-brand-light: #93c5fd;
    --color-border: #e2e8f0;
    --color-surface: #ffffff;
    --color-text: #0f172a;
    --radius-md: 3px;
  }
`

export function VisualEditor({
  value,
  onChange,
  dataProvider,
  storageProvider,
  localeProvider,
  readOnly,
  iframeCssUrls,
  iframeJsUrls,
  googleFonts,
  className,
  style,
}: VisualEditorProps) {
  
  // ── State ──
  const [blocks, setBlocks] = useState<Block[]>(value)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [viewMode, setViewMode] = useState<'visual' | 'preview' | 'code'>('visual')
  const [device, setDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop')

  const selectedBlock = useMemo(() => blocks.find(b => b.id === selectedId) || null, [blocks, selectedId])
  const htmlResult = useMemo(() => blocksToHtml(blocks), [blocks])

  // ── Handlers ──
  const notifyChanges = useCallback((newBlocks: Block[]) => {
    setBlocks(newBlocks)
    onChange({
      blocks: newBlocks,
      html: blocksToHtml(newBlocks),
      assets: [] // In real app, extract used assets from blocks
    })
  }, [onChange])

  const handleAddBlock = (type: BlockType) => {
    const id = Math.random().toString(36).substr(2, 9)
    const def = BLOCK_DEFINITIONS[type]
    const newBlock: Block = {
      id,
      type,
      props: { ...def.defaultProps },
      children: def.isContainer ? [] : undefined
    }
    notifyChanges([...blocks, newBlock])
    setSelectedId(id)
  }

  const handleUpdateProps = (id: string, newProps: Record<string, any>) => {
    const newBlocks = blocks.map(b => b.id === id ? { ...b, props: newProps } : b)
    notifyChanges(newBlocks)
  }

  const handleDelete = (id: string) => {
    notifyChanges(blocks.filter(b => b.id !== id))
    if (selectedId === id) setSelectedId(null)
  }

  const handleCopy = (id: string) => {
    const index = blocks.findIndex(b => b.id === id)
    if (index === -1) return
    const block = blocks[index]
    const newId = Math.random().toString(36).substr(2, 9)
    const newBlock = { ...block, id: newId, props: { ...block.props } }
    const newBlocks = [...blocks]
    newBlocks.splice(index + 1, 0, newBlock)
    notifyChanges(newBlocks)
  }

  return (
    <div 
      data-tuskun-visual-editor
      className={className}
      style={{
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        height: 'calc(100vh - 40px)', // adjust based on container
        minHeight: '600px',
        background: '#f8fafc',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-md)',
        overflow: 'hidden',
        ...style
      }}
    >
      <style>{CSS_VARS}</style>

      {/* Header Toolbar */}
      <div style={{ height: '48px', borderBottom: '1px solid var(--color-border)', background: '#fff', display: 'flex', alignItems: 'center', padding: '0 16px', gap: '20px' }}>
        <div style={{ display: 'flex', background: '#f1f5f9', padding: '2px', borderRadius: '3px' }}>
          <button 
            onClick={() => setViewMode('visual')}
            style={{ padding: '4px 12px', fontSize: '12px', border: 'none', background: viewMode === 'visual' ? '#fff' : 'none', borderRadius: '2px', cursor: 'pointer', boxShadow: viewMode === 'visual' ? '0 1px 2px rgba(0,0,0,0.1)' : 'none' }}
          >
            Visual
          </button>
          <button 
            onClick={() => setViewMode('preview')}
            style={{ padding: '4px 12px', fontSize: '12px', border: 'none', background: viewMode === 'preview' ? '#fff' : 'none', borderRadius: '2px', cursor: 'pointer', boxShadow: viewMode === 'preview' ? '0 1px 2px rgba(0,0,0,0.1)' : 'none', display: 'flex', alignItems: 'center', gap: '4px' }}
          >
            <Eye size={14} /> Preview
          </button>
          <button 
            onClick={() => setViewMode('code')}
            style={{ padding: '4px 12px', fontSize: '12px', border: 'none', background: viewMode === 'code' ? '#fff' : 'none', borderRadius: '2px', cursor: 'pointer', boxShadow: viewMode === 'code' ? '0 1px 2px rgba(0,0,0,0.1)' : 'none', display: 'flex', alignItems: 'center', gap: '4px' }}
          >
             <CodeIcon size={14} /> Code
          </button>
        </div>

        {viewMode === 'preview' && (
           <div style={{ display: 'flex', gap: '8px', marginLeft: 'auto', marginRight: 'auto' }}>
              <button onClick={() => setDevice('desktop')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: device === 'desktop' ? 'var(--color-brand)' : '#94a3b8' }}><Laptop size={18} /></button>
              <button onClick={() => setDevice('tablet')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: device === 'tablet' ? 'var(--color-brand)' : '#94a3b8' }}><Tablet size={18} /></button>
              <button onClick={() => setDevice('mobile')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: device === 'mobile' ? 'var(--color-brand)' : '#94a3b8' }}><Smartphone size={18} /></button>
           </div>
        )}

        <div style={{ marginLeft: 'auto', display: 'flex', gap: '8px' }}>
           <button style={{ padding: '6px 16px', background: 'var(--color-brand)', color: '#fff', border: 'none', borderRadius: '3px', cursor: 'pointer', fontSize: '13px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Save size={16} /> Save Changes
           </button>
        </div>
      </div>

      {/* Main Workspace */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        {viewMode === 'visual' && !readOnly && (
          <Palette onAddBlock={handleAddBlock} />
        )}

        <div style={{ flex: 1, overflow: 'hidden', position: 'relative' }}>
          {viewMode === 'visual' ? (
            <Canvas
              blocks={blocks}
              selectedId={selectedId}
              onSelect={setSelectedId}
              onDelete={handleDelete}
              onCopy={handleCopy}
              onReorder={notifyChanges}
            />
          ) : viewMode === 'preview' ? (
            <IframePreview 
              html={htmlResult} 
              cssUrls={iframeCssUrls} 
              jsUrls={iframeJsUrls} 
              googleFonts={googleFonts} 
            />
          ) : (
            <textarea
              value={htmlResult}
              readOnly
              style={{ width: '100%', height: '100%', padding: '24px', fontFamily: 'monospace', fontSize: '13px', border: 'none', outline: 'none', background: '#0f172a', color: '#94a3b8', resize: 'none' }}
            />
          )}
        </div>

        {viewMode === 'visual' && selectedBlock && !readOnly && (
          <PropertiesPanel
            block={selectedBlock}
            onChange={handleUpdateProps}
            onClose={() => setSelectedId(null)}
            dataProvider={dataProvider}
            storageProvider={storageProvider}
          />
        )}
      </div>
    </div>
  )
}
