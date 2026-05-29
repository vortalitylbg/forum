export type ThreadMode = 'discussion' | 'qna' | 'showcase' | 'debate' | 'wiki'

export type VoteType = 'relevant' | 'humor' | 'creative' | 'insight' | 'constructive'

export interface VoteCounts {
  relevant: number
  humor: number
  creative: number
  insight: number
  constructive: number
}

export interface KryvoxUser {
  id: string
  displayName: string
  email: string | null
  photoURL: string | null
  bio: string
  createdAt: number
  reputation: Record<string, number>
  isAnonymous: boolean
  badgeCount: number
}

export interface Thread {
  id: string
  title: string
  content: string
  authorId: string
  authorName: string
  authorPhotoURL: string | null
  mode: ThreadMode
  tags: string[]
  createdAt: number
  updatedAt: number
  isArchived: boolean
  summary: string
  voteCounts: VoteCounts
  postCount: number
  isPinned: boolean
}

export interface Post {
  id: string
  threadId: string
  content: string
  authorId: string
  authorName: string
  authorPhotoURL: string | null
  parentId: string | null
  createdAt: number
  editedAt: number | null
  voteCounts: VoteCounts
  isBestAnswer: boolean
}

export interface Vote {
  id: string
  userId: string
  targetId: string
  targetType: 'thread' | 'post'
  voteType: VoteType
  createdAt: number
}

export const VOTE_LABELS: Record<VoteType, { label: string; icon: string; color: string }> = {
  relevant: { label: 'Pertinent', icon: '🎯', color: 'text-blue-500' },
  humor: { label: 'Humoristique', icon: '😂', color: 'text-yellow-500' },
  creative: { label: 'Créatif', icon: '✨', color: 'text-purple-500' },
  insight: { label: 'Perspicace', icon: '💡', color: 'text-emerald-500' },
  constructive: { label: 'Constructif', icon: '🤝', color: 'text-rose-500' },
}

export const THREAD_MODE_LABELS: Record<ThreadMode, { label: string; description: string; icon: string }> = {
  discussion: { label: 'Discussion', description: 'Débat ouvert et échanges libres', icon: '💬' },
  qna: { label: 'Q&R', description: 'Question / Réponse', icon: '❓' },
  showcase: { label: 'Showcase', description: 'Partage de création', icon: '🎨' },
  debate: { label: 'Débat', description: 'Argumentation structurée', icon: '⚔️' },
  wiki: { label: 'Wiki', description: 'Document collaboratif', icon: '📚' },
}

export const POPULAR_TAGS = [
  'tech', 'dev', 'design', 'art', 'music', 'gaming',
  'science', 'philosophy', 'politics', 'sport', 'cuisine',
  'travel', 'cinema', 'literature', 'history', 'nature',
  'ai', 'startup', 'photography', 'diy',
]
