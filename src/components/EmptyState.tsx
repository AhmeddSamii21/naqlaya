import { SearchIcon } from './Icons'

interface EmptyStateProps {
  title: string
  message: string
  actionLabel: string
  onAction: () => void
}

export default function EmptyState({
  title,
  message,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <div className="empty-state" role="status">
      <span className="empty-state__icon" aria-hidden="true">
        <SearchIcon width={30} height={30} />
      </span>
      <h3>{title}</h3>
      <p>{message}</p>
      <button type="button" className="btn btn-outline" onClick={onAction}>
        {actionLabel}
      </button>
    </div>
  )
}
