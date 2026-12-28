/** Page container: full width, with the same small gutter as Dennis's pages (`--gutter` in design/v3.css). */
export default function Container({ as: Tag = 'div', className = '', children }) {
  return <Tag className={`w-full px-[var(--gutter)] ${className}`}>{children}</Tag>
}
