import { useId, useState } from 'react'
import { ScrollTrigger } from '../../lib/gsap'
import { PlusIcon } from '../ui/Icons'

function Item({ title, children, open, onToggle }) {
  const id = useId()
  return (
    <div className="border-t border-ink/15 last:border-b">
      <h3>
        <button type="button" onClick={onToggle} aria-expanded={open} aria-controls={id} className="flex w-full items-center justify-between py-5 text-left text-sm font-bold">
          {title}
          <PlusIcon className={`size-4 transition-transform duration-500 ease-expo ${open ? 'rotate-[135deg]' : ''}`} />
        </button>
      </h3>
      <div
        id={id}
        inert={!open}
        onTransitionEnd={() => ScrollTrigger.refresh()}
        className={`grid transition-all duration-500 ease-expo ${open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
      >
        <div className="overflow-hidden">
          <div className="pb-5 text-sm leading-relaxed text-muted">{children}</div>
        </div>
      </div>
    </div>
  )
}

function Accordion({ items }) {
  const [open, setOpen] = useState(0)
  return (
    <div>
      {items.map((item, i) => (
        <Item key={item.title} title={item.title} open={open === i} onToggle={() => setOpen(open === i ? -1 : i)}>
          {item.body}
        </Item>
      ))}
    </div>
  )
}

export default Accordion
