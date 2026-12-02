import { useEffect, useState } from 'react'
import { categories, products } from '../../data/products'
import { ScrollTrigger } from '../../lib/gsap'
import { ArrowIcon } from '../ui/Icons'
import Magnetic from '../ui/Magnetic'
import PillTabs from '../ui/PillTabs'
import ProductCard from '../ui/ProductCard'
import RevealText from '../ui/RevealText'
import TLink from '../ui/TLink'

const tabs = [{ id: 'all', label: 'All' }, ...categories.map(({ id, label }) => ({ id, label }))]

function Featured() {
  const [tab, setTab] = useState('all')
  const list = products.filter((p) => tab === 'all' || p.category === tab).slice(0, 8)

  useEffect(() => {
    ScrollTrigger.refresh()
  }, [tab])

  return (
    <section className="px-4 py-24 md:px-10 md:py-36">
      <div className="mb-12 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="eyebrow mb-4 text-accent">Fresh in</p>
          <RevealText className="display text-6xl md:text-8xl">
            New <em>arrivals</em>
          </RevealText>
        </div>
        <PillTabs tabs={tabs} active={tab} onChange={setTab} label="Filter new arrivals" />
      </div>

      <ul key={tab} className="grid grid-cols-2 gap-x-3 gap-y-10 md:gap-x-5 lg:grid-cols-4">
        {list.map((product, i) => (
          <li key={product.id}>
            <ProductCard product={product} index={i} />
          </li>
        ))}
      </ul>

      <div className="mt-16 flex justify-center">
        <Magnetic>
          <TLink to={tab === 'all' ? '/shop' : `/shop?cat=${tab}`} className="btn btn-dark">
            View the full collection <ArrowIcon className="size-4" />
          </TLink>
        </Magnetic>
      </div>
    </section>
  )
}

export default Featured
