import { useEffect } from 'react'
import Campaign from '../components/home/Campaign'
import Categories from '../components/home/Categories'
import Featured from '../components/home/Featured'
import Hero from '../components/home/Hero'
import Lookbook from '../components/home/Lookbook'
import ShopTheLook from '../components/home/ShopTheLook'
import Statement from '../components/home/Statement'
import Marquee from '../components/ui/Marquee'

function Home() {
  useEffect(() => {
    document.title = 'ORVA | Modern wardrobe'
  }, [])

  return (
    <>
      <Hero />
      <Marquee
        className="border-b border-ink/10 py-5 md:py-7"
        itemClassName="display text-4xl md:text-6xl"
        items={['Winter 2026', 'Free shipping over $200', 'New season knits', '30 day returns']}
      />
      <Categories />
      <Featured />
      <Marquee
        className="-rotate-2 scale-105 bg-ink py-4 text-paper"
        itemClassName="eyebrow text-sm"
        speed={22}
        items={['Womenswear', 'Menswear', 'Shoes', 'Accessories', 'Small runs']}
      />
      <Statement />
      <Campaign />
      <ShopTheLook />
      <Lookbook />
    </>
  )
}

export default Home
