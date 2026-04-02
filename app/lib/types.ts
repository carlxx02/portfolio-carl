// Database types (mirrors Supabase schema)
export interface Project {
  id: string
  title: string
  category: string
  description: string
  input_problem: string
  process_steps: string[]
  output_result: string
  tags: string[]
  metrics: Record<string, string>
  color: 'cyan' | 'green' | 'amber'
  featured: boolean
  created_at: string
  updated_at: string
}

export interface Skill {
  id: string
  name: string
  category: 'language' | 'bi_tool' | 'database' | 'automation' | 'cloud' | 'web' | 'other'
  proficiency: number // 0-100
  years_experience: number
  icon?: string
  color?: string
}

export interface Experience {
  id: string
  role: string
  company: string
  company_url?: string
  period_start: string
  period_end?: string
  is_current: boolean
  location: string
  employment_type: 'full-time' | 'part-time' | 'freelance' | 'contract'
  highlights: string[]
  tools: string[]
  key_metric: string
  color: string
  sort_order: number
}

export interface Message {
  id: string
  service: string
  name: string
  email: string
  message: string
  status: 'new' | 'read' | 'replied' | 'archived'
  created_at: string
  replied_at?: string
}

export interface Analytics {
  id: string
  event: string
  data?: Record<string, unknown>
  session_id?: string
  created_at: string
}

// Component prop types
export interface PipelineData {
  id: string
  title: string
  category: string
  tags: string[]
  color: 'cyan' | 'green' | 'amber'
  input: { label: string; description: string; icon: string }
  process: { label: string; steps: string[]; icon: string }
  output: { label: string; description: string; icon: string }
  metrics: { label: string; value: string; delta: string }[]
}

export interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

export interface KPIStat {
  label: string
  value: string
  color: 'cyan' | 'green' | 'amber'
  icon: string
}

// API response types
export interface ChatApiResponse {
  reply?: string
  error?: string
}

export interface ContactApiResponse {
  success?: boolean
  message?: string
  error?: string
}

// Supabase Database type (for type-safe queries)
export type Database = {
  public: {
    Tables: {
      projects: {
        Row: Project
        Insert: Omit<Project, 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Omit<Project, 'id' | 'created_at'>>
      }
      skills: {
        Row: Skill
        Insert: Omit<Skill, 'id'>
        Update: Partial<Omit<Skill, 'id'>>
      }
      experience: {
        Row: Experience
        Insert: Omit<Experience, 'id'>
        Update: Partial<Omit<Experience, 'id'>>
      }
      messages: {
        Row: Message
        Insert: Omit<Message, 'id' | 'created_at'>
        Update: Partial<Omit<Message, 'id'>>
      }
      analytics: {
        Row: Analytics
        Insert: Omit<Analytics, 'id' | 'created_at'>
        Update: never
      }
    }
  }
}
