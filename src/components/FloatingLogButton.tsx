import './FloatingLogButton.css'

export function FloatingLogButton({ onClick }: { onClick: () => void }) {
  return (
    <button className="fab" onClick={onClick} aria-label="Go to Log">
      ✎
    </button>
  )
}
