export default function Container({ children, className = '' }) {
  return <div className={`page-wrap ${className}`}>{children}</div>
}
