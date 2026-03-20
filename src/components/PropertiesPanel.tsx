import React from 'react'
import { Block, BlockType, DataProvider, StorageProvider } from '../types'
import { BLOCK_DEFINITIONS } from '../blocks/registry'
import { RichTextEditor } from '@tuskun/rich-text-editor'
import { Settings, X } from 'lucide-react'

interface PropertiesPanelProps {
  block: Block | null
  onChange: (id: string, props: Record<string, any>) => void
  onClose: () => void
  dataProvider?: DataProvider
  storageProvider?: StorageProvider
}

export function PropertiesPanel({
  block,
  onChange,
  onClose,
  dataProvider,
  storageProvider,
}: PropertiesPanelProps) {
  if (!block) return null

  const def = BLOCK_DEFINITIONS[block.type]

  const handleChange = (key: string, value: any) => {
    onChange(block.id, { ...block.props, [key]: value })
  }

  return (
    <div
      style={{
        width: '320px',
        background: '#fff',
        borderLeft: '1px solid var(--color-border, #e2e8f0)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          padding: '12px 16px',
          borderBottom: '1px solid #e2e8f0',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: '#f8fafc',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', fontWeight: 600 }}>
          <Settings size={16} color="var(--color-brand, #3b82f6)" />
          {def.label} Settings
        </div>
        <button
          onClick={onClose}
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8' }}
        >
          <X size={18} />
        </button>
      </div>

      <div style={{ padding: '16px', flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {/* Render different fields based on block type */}
        {block.type === 'text' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <label style={{ fontSize: '12px', fontWeight: 600, color: '#64748b' }}>Content</label>
            <textarea
              value={block.props.content || ''}
              onChange={(e) => handleChange('content', e.target.value)}
              style={{ width: '100%', height: '80px', padding: '8px', border: '1px solid #e2e8f0', borderRadius: '3px', fontSize: '13px' }}
            />
          </div>
        )}

        {block.type === 'rich_text' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <label style={{ fontSize: '12px', fontWeight: 600, color: '#64748b' }}>Rich Content</label>
            {/* Note: RichTextEditor here for editing */}
            <RichTextEditor
              value={block.props.content || { en: '' }}
              onChange={(val) => handleChange('content', val)}
              mode="content"
              toolbar={{ bold: true, italic: true, link: true, heading: true }}
              minHeight={200}
            />
          </div>
        )}

        {block.type === 'image' && (
          <>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <label style={{ fontSize: '12px', fontWeight: 600, color: '#64748b' }}>Image URL</label>
              <div style={{ display: 'flex', gap: '4px' }}>
                <input
                  value={block.props.url || ''}
                  onChange={(e) => handleChange('url', e.target.value)}
                  style={{ flex: 1, padding: '8px', border: '1px solid #e2e8f0', borderRadius: '3px', fontSize: '13px' }}
                />
                <button 
                   style={{ padding: '8px 12px', background: '#f1f5f9', border: '1px solid #e2e8f0', borderRadius: '3px', cursor: 'pointer', fontSize: '12px' }}
                   onClick={() => alert('MediaManager integration...')}
                >
                  Pick
                </button>
              </div>
            </div>
          </>
        )}

        {/* Global Styles for all blocks */}
        <div style={{ borderTop: '1px solid #f1f5f9', paddingTop: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ fontSize: '12px', fontWeight: 600, color: '#64748b' }}>Styles</div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <label style={{ fontSize: '10px', color: '#94a3b8' }}>Margin Top</label>
              <input 
                value={block.props.marginTop || '0px'}
                onChange={(e) => handleChange('marginTop', e.target.value)}
                style={{ width: '100%', padding: '6px', border: '1px solid #e2e8f0', borderRadius: '3px', fontSize: '12px' }}
              />
            </div>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <label style={{ fontSize: '10px', color: '#94a3b8' }}>Margin Bottom</label>
              <input 
                value={block.props.marginBottom || '20px'}
                onChange={(e) => handleChange('marginBottom', e.target.value)}
                style={{ width: '100%', padding: '6px', border: '1px solid #e2e8f0', borderRadius: '3px', fontSize: '12px' }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
