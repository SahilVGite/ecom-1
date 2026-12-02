// Photos are served by the Unsplash image CDN, resized on the fly.
export function photo(id, { w = 900, h, focus, q = 72 } = {}) {
  const params = new URLSearchParams({ auto: 'format', fit: 'crop', w, q })
  if (h) params.set('h', h)
  if (focus) {
    const [x, y, z] = focus
    params.set('crop', 'focalpoint')
    params.set('fp-x', x)
    params.set('fp-y', y)
    params.set('fp-z', z)
  }
  return `https://images.unsplash.com/photo-${id}?${params}`
}

export function photoSet(id, { ratio = 1.25, focus, widths = [400, 700, 1000, 1400] } = {}) {
  return widths
    .map((w) => `${photo(id, { w, h: Math.round(w * ratio), focus })} ${w}w`)
    .join(', ')
}
