import React from 'react'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { Trash2, Copy, Move, Settings } from 'lucide-react'
import { Block } from '../types'

interface SortableBlockProps {
  block: Block
  isSelected: boolean
  onSelect: (id: string) => void
  onDelete: (id: string) => void
  onCopy: (id: string) => void
  renderContent: (block: Block) => React.ReactNode
}

export function SortableBlock({
  block,
  isSelected,
  onSelect,
  onDelete,
  onCopy,
  renderContent,
}: SortableBlockProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: block.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.3 : 1,
    position: 'relative' as const,
    marginBottom: '8px',
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      onClick={(e) => {
        e.stopPropagation()
        onSelect(block.id)
      }}
    >
      <div
        style={{
          border: isSelected ? '2px solid var(--color-brand, #3b82f6)' : '1px dashed transparent',
          borderRadius: '3px',
          padding: '4px',
          background: isSelected ? 'rgba(59, 130, 246, 0.05)' : 'transparent',
          position: 'relative',
          transition: 'all 0.2s',
          cursor: 'default',
        }}
        onMouseEnter={(e) => {
          if (!isSelected) e.currentTarget.style.borderColor = 'var(--color-brand-light, #93c5fd)'
        }}
        onMouseLeave={(e) => {
          if (!isSelected) e.currentTarget.style.borderColor = 'transparent'
        }}
      >
        {/* Render actual block content */}
        {renderContent(block)}

        {/* Action Toolbar (visible when selected or hover) */}
        {isSelected && (
          <div
            style={{
              position: 'absolute',
              top: '-32px',
              right: '0',
              display: 'flex',
              gap: '4px',
              background: 'var(--color-brand, #3b82f6)',
              padding: '4px',
              borderRadius: '3px 3px 0 0',
              zIndex: 10,
            }}
          >
            <div
              {...attributes}
              {...listeners}
              style={{ cursor: 'grab', padding: '2px', color: '#fff' }}
            >
              <Move size={14} />
            </div>
            <button
              onClick={() => onCopy(block.id)}
              style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer', padding: '2px' }}
            >
              <Copy size={14} />
            </button>
            <button
              onClick={() => onDelete(block.id)}
              style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer', padding: '2px' }}
            >
              <Trash2 size={14} />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
