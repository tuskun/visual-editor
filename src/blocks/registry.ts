import React from 'react'
import { Type, Image, FileText, Columns, LucideIcon, Type as TypeIcon, Maximize2, Code, Database, MousePointer2, FormInput, LayoutList, MapPin, Video } from 'lucide-react'
import { BlockType } from '../types'

export interface BlockDefinition {
  type: BlockType
  label: string
  icon: LucideIcon
  defaultProps: Record<string, any>
  isContainer?: boolean
}

export const BLOCK_DEFINITIONS: Record<BlockType, BlockDefinition> = {
  text: {
    type: 'text',
    label: 'Text',
    icon: TypeIcon,
    defaultProps: { content: 'New Text Block', textAlign: 'left', fontSize: '16px', color: '#000' }
  },
  rich_text: {
    type: 'rich_text',
    label: 'Rich Text',
    icon: FileText,
    defaultProps: { content: { en: '<p>Edit this content...</p>' } }
  },
  image: {
    type: 'image',
    label: 'Image',
    icon: Image,
    defaultProps: { url: '', alt: '', width: '100%', borderRadius: '0px' }
  },
  columns: {
    type: 'columns',
    label: 'Columns',
    isContainer: true,
    icon: Columns,
    defaultProps: { gap: '20px', stackOnMobile: true, layout: [50, 50] }
  },
  spacer: {
    type: 'spacer',
    label: 'Spacer',
    icon: Maximize2,
    defaultProps: { height: '32px' }
  },
  html: {
    type: 'html',
    label: 'HTML Code',
    icon: Code,
    defaultProps: { code: '<div>Custom HTML</div>' }
  },
  dynamic: {
    type: 'dynamic',
    label: 'Dynamic Tag',
    icon: Database,
    defaultProps: { tag: 'settings.site_name' }
  },
  button: {
    type: 'button',
    label: 'Button',
    icon: MousePointer2,
    defaultProps: { text: 'Click Me', url: '#', variant: 'primary', padding: '10px 20px' }
  },
  form: {
    type: 'form',
    label: 'Form',
    icon: FormInput,
    defaultProps: { formId: '', successMsg: 'Sent!' }
  },
  collection: {
    type: 'collection',
    label: 'Collection List',
    icon: LayoutList,
    defaultProps: { collectionId: '', limit: 5, template: 'default' }
  },
  map: {
    type: 'map',
    label: 'Map',
    icon: MapPin,
    defaultProps: { address: '', zoom: 12, height: '300px' }
  },
  video: {
    type: 'video',
    label: 'Video',
    icon: Video,
    defaultProps: { url: '', autoPlay: false, loop: false }
  }
}

export const BLOCK_TYPES = Object.keys(BLOCK_DEFINITIONS) as BlockType[]
