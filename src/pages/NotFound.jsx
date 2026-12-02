import { useEffect } from 'react'
import { ArrowIcon } from '../components/ui/Icons'
import TLink from '../components/ui/TLink'

function NotFound() {
  useEffect(() => {
    document.title = 'Page not found | ORVA'
  }, [])

  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 px-6 text-center">
      <p className="display text-[34vw] md:text-[18vw]">404</p>
      <h1 className="display text-3xl italic md:text-5xl">This piece has left the rail.</h1>
      <TLink to="/shop" className="btn btn-dark">
        Back to the shop <ArrowIcon className="size-4" />
      </TLink>
    </div>
  )
}

export default NotFound
