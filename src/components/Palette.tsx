import React from 'react'
import { BLOCK_DEFINITIONS, BLOCK_TYPES } from '../blocks/registry'
import { BlockType } from '../types'

interface PaletteProps {
  onAddBlock: (type: BlockType) => void
}

export function Palette({ onAddBlock }: PaletteProps) {
  return (
    <div
      style={{
        width: '260px',
        background: '#fff',
        borderRight: '1px solid var(--color-border, #e2e8f0)',
        padding: '16px',
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        overflowY: 'auto',
      }}
    >
      <div style={{ fontSize: '13px', fontWeight: 600, color: '#64748b', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
        Add Blocks
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
        {BLOCK_TYPES.map((type) => {
          const def = BLOCK_DEFINITIONS[type]
          const Icon = def.icon
          return (
            <button
              key={type}
              onClick={() => onAddBlock(type)}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                padding: '12px 8px',
                background: '#f8fafc',
                border: '1px solid #e2e8f0',
                borderRadius: '3px',
                cursor: 'pointer',
                transition: 'all 0.15s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--color-brand, #3b82f6)'
                e.currentTarget.style.background = '#eff6ff'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '#e2e8f0'
                e.currentTarget.style.background = '#f8fafc'
              }}
            >
              <Icon size={20} color="#475569" />
              <div style={{ fontSize: '11px', fontWeight: 500, color: '#475569' }}>{def.label}</div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
