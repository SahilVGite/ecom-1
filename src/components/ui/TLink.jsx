import { useHref } from 'react-router'
import { useTransition } from '../../context/transition'

// A link that plays the page transition before navigating.
function TLink({ to, onClick, children, ...props }) {
  const { go } = useTransition()
  const href = useHref(to)

  const handleClick = (event) => {
    onClick?.(event)
    const modified = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey
    if (event.defaultPrevented || event.button !== 0 || modified) return
    event.preventDefault()
    go(to)
  }

  return (
    <a href={href} onClick={handleClick} {...props}>
      {children}
    </a>
  )
}

export default TLink
