import React from 'react'
import type { MultilingualContent, LocaleProvider } from '@tuskun/rich-text-editor'

export type BlockType = 
  | 'text' | 'image' | 'rich_text' | 'columns' | 'spacer' 
  | 'html' | 'dynamic' | 'button' | 'form' | 'collection' | 'map' | 'video'

export interface Block {
  id: string
  type: BlockType
  props: Record<string, any>
  children?: Block[] // For nested blocks (like rows/columns)
  slot?: string      // For multi-slot blocks (not standard columns, but custom slots if needed)
}

export interface RenderContext {
  locale: string
  data: any
  settings: any
  isLoggedIn?: boolean
  currentUser?: any
}

export interface CollectionInfo {
  id: string
  name: string
  icon?: string
}

export interface FieldSchema {
  id: string
  name: string
  type: 'text' | 'number' | 'image' | 'date' | 'boolean' | 'relation'
}

export interface CollectionOptions {
  limit?: number
  order?: { field: string, dir: 'asc' | 'desc' }
  filters?: any
}

export interface CollectionResult {
  items: any[]
  total: number
}

export interface DataProvider {
  getCollections(): Promise<CollectionInfo[]>
  getSchema(collectionId: string): Promise<FieldSchema[]>
  fetch(collectionId: string, options: CollectionOptions): Promise<CollectionResult>
  getContext(): any
}

export interface Asset {
  id: string
  url: string
  filename?: string
  altText?: MultilingualContent
}

export interface StorageProvider {
  upload(file: File | Blob): Promise<Asset>
  getAssets(query: any): Promise<{ items: Asset[], nextCursor?: string }>
}

export interface EditorResult {
  html: string
  blocks: Block[]
  assets: Asset[]
}

export interface VisualEditorProps {
  /** Blok ağacı (zorunlu) */
  value: Block[]
  /** Değişiklik callback'i */
  onChange: (result: EditorResult) => void
  /** Başlangıç modu (varsayılan: 'visual') */
  defaultMode?: 'visual' | 'code'
  
  // Provider'lar
  dataProvider?: DataProvider
  storageProvider?: StorageProvider
  localeProvider?: LocaleProvider
  
  // Özellikler
  readOnly?: boolean
  iframeCssUrls?: string[]
  iframeJsUrls?: string[]
  googleFonts?: string[]
  
  // Stil
  className?: string
  style?: React.CSSProperties
}
