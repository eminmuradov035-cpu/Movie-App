import { Film } from 'lucide-react'

export function EmptyState({ title, message }: { title: string; message: string }) {
  return (
    <div className="empty-state">
      <Film size={42} aria-hidden="true" />
      <h2>{title}</h2>
      <p>{message}</p>
    </div>
  )
}
