import React from 'react'
import { 
  DndContext, 
  closestCenter, 
  KeyboardSensor, 
  PointerSensor, 
  useSensor, 
  useSensors,
  DragEndEvent
} from '@dnd-kit/core'
import { 
  arrayMove, 
  SortableContext, 
  sortableKeyboardCoordinates, 
  verticalListSortingStrategy 
} from '@dnd-kit/sortable'
import { Block } from '../types'
import { SortableBlock } from './SortableBlock'

interface CanvasProps {
  blocks: Block[]
  selectedId: string | null
  onSelect: (id: string) => void
  onDelete: (id: string) => void
  onCopy: (id: string) => void
  onReorder: (newBlocks: Block[]) => void
}

export function Canvas({
  blocks,
  selectedId,
  onSelect,
  onDelete,
  onCopy,
  onReorder,
}: CanvasProps) {
  
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  )

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event
    if (over && active.id !== over.id) {
      const oldIndex = blocks.findIndex((b) => b.id === active.id)
      const newIndex = blocks.findIndex((b) => b.id === over.id)
      onReorder(arrayMove(blocks, oldIndex, newIndex))
    }
  }

  const renderBlockContent = (block: Block) => {
    switch (block.type) {
      case 'text':
        return <div style={{ fontSize: block.props.fontSize, color: block.props.color }}>{block.props.content}</div>
      case 'rich_text':
        const html = typeof block.props.content === 'object' ? (block.props.content['en'] || '') : (block.props.content || '')
        return <div dangerouslySetInnerHTML={{ __html: html }} />
      case 'image':
        return <img src={block.props.url} alt={block.props.alt} style={{ width: '100%', borderRadius: block.props.borderRadius }} />
      case 'columns':
        return (
          <div style={{ display: 'flex', gap: block.props.gap || '20px' }}>
             {(block.props.layout || [50, 50]).map((w: number, i: number) => (
               <div key={i} style={{ flex: w, border: '1px dashed #e2e8f0', padding: '10px', minHeight: '50px' }}>
                 Column {i+1}
               </div>
             ))}
          </div>
        )
      case 'spacer':
        return <div style={{ height: block.props.height || '32px', background: '#f8fafc', border: '1px dashed #e2e8f0' }} />
      case 'button':
        return (
          <div style={{ textAlign: 'center' }}>
            <button style={{ 
              padding: block.props.padding || '10px 20px', 
              background: block.props.variant === 'primary' ? '#3b82f6' : '#e2e8f0',
              color: block.props.variant === 'primary' ? '#fff' : '#000',
              border: 'none', borderRadius: '3px'
            }}>
              {block.props.text || 'Button'}
            </button>
          </div>
        )
      default:
        return <div style={{ padding: '8px', background: '#f1f5f9', fontSize: '12px' }}>Block: {block.type}</div>
    }
  }

  return (
    <div 
      style={{ 
        flex: 1, 
        background: '#fff', 
        padding: '40px', 
        minHeight: '100%', 
        overflowY: 'auto',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center'
      }}
      onClick={() => onSelect('')}
    >
      <div style={{ width: '100%', maxWidth: '800px' }}>
        <DndContext 
          sensors={sensors} 
          collisionDetection={closestCenter} 
          onDragEnd={handleDragEnd}
        >
          <SortableContext items={blocks.map(b => b.id)} strategy={verticalListSortingStrategy}>
            {blocks.map((block) => (
              <SortableBlock
                key={block.id}
                block={block}
                isSelected={selectedId === block.id}
                onSelect={onSelect}
                onDelete={onDelete}
                onCopy={onCopy}
                renderContent={renderBlockContent}
              />
            ))}
          </SortableContext>
        </DndContext>
        
        {blocks.length === 0 && (
          <div style={{ border: '2px dashed #e2e8f0', padding: '60px', borderRadius: '3px', textAlign: 'center', color: '#94a3b8' }}>
            Canvas is empty. Add a block to get started.
          </div>
        )}
      </div>
    </div>
  )
}
