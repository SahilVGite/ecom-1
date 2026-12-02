const apparel = ['XS', 'S', 'M', 'L', 'XL']
const womensShoes = ['36', '37', '38', '39', '40', '41']
const mensShoes = ['40', '41', '42', '43', '44', '45']
const oneSize = ['One size']

const c = {
  ink: { name: 'Ink', hex: '#1b1a19' },
  camel: { name: 'Camel', hex: '#b88a56' },
  saffron: { name: 'Saffron', hex: '#e8a317' },
  poppy: { name: 'Poppy', hex: '#c22f2f' },
  blush: { name: 'Blush', hex: '#e7bfc3' },
  olive: { name: 'Olive', hex: '#5f5a38' },
  cognac: { name: 'Cognac', hex: '#7d4f37' },
  navy: { name: 'Navy', hex: '#2c3c5e' },
  chalk: { name: 'Chalk', hex: '#eeece6' },
  rust: { name: 'Rust', hex: '#a9603f' },
  denim: { name: 'Denim', hex: '#7d93ab' },
  gold: { name: 'Gold', hex: '#c9a35a' },
  tan: { name: 'Tan', hex: '#c8773e' },
}

// To add a product, copy an entry and swap in an Unsplash photo id.
export const products = [
  {
    id: 'atlas-wrap-coat', name: 'Atlas Wrap Coat', category: 'women', price: 289, badge: 'New',
    photo: '1539533018447-63fcce2678e3', colors: [c.camel, c.ink], sizes: apparel, rating: 4.9, reviews: 132,
    description: 'A long, fluid wrap coat with a deep lapel and self-tie belt. Cut to move over knitwear without bulk.',
    details: ['70% wool, 30% recycled polyamide', 'Fully lined with two side pockets', 'Dry clean only'],
  },
  {
    id: 'terra-bomber', name: 'Terra Bomber', category: 'men', price: 172, badge: 'New',
    photo: '1591047139829-d91aecb6caea', colors: [c.rust, c.olive, c.ink], sizes: apparel, rating: 4.7, reviews: 87,
    description: 'A lightweight bomber in a washed terracotta shell with ribbed trims and a clean zip front.',
    details: ['Water-resistant recycled nylon', 'Two-way front zip', 'Machine wash cold'],
  },
  {
    id: 'prism-runner', name: 'Prism Runner', category: 'shoes', price: 158, badge: 'New',
    photo: '1560769629-975ec94e6a86', colors: [c.chalk, c.poppy], sizes: mensShoes, rating: 4.8, reviews: 214,
    description: 'A chunky everyday runner with layered colour panels and a soft, springy sole.',
    details: ['Mesh and suede upper', 'Cushioned EVA midsole', 'Spare laces included'],
  },
  {
    id: 'carmine-top-handle', name: 'Carmine Top Handle', category: 'accessories', price: 265,
    photo: '1584917865442-de89df76afd3', colors: [c.poppy, c.ink], sizes: oneSize, rating: 4.9, reviews: 61,
    description: 'A structured top-handle bag in polished leather with a detachable shoulder strap.',
    details: ['Full-grain leather', 'Suede-lined interior with zip pocket', '28 x 22 x 11 cm'],
  },
  {
    id: 'cognac-moto-jacket', name: 'Cognac Moto Jacket', category: 'men', price: 360, badge: 'Bestseller',
    photo: '1487222477894-8943e31ef7b2', colors: [c.cognac, c.ink], sizes: apparel, rating: 4.9, reviews: 305,
    description: 'The asymmetric moto, softened. Supple leather in a warm cognac that deepens with wear.',
    details: ['Vegetable-tanned leather', 'Gunmetal hardware', 'Specialist leather clean'],
  },
  {
    id: 'solar-coord-set', name: 'Solar Co-ord Set', category: 'women', price: 164, badge: 'Trending',
    photo: '1515886657613-9f3515b0c78f', colors: [c.saffron, c.ink], sizes: apparel, rating: 4.7, reviews: 178,
    description: 'A saffron cropped hoodie and cuffed jogger in heavyweight brushed fleece.',
    details: ['100% organic cotton fleece', 'Sold as a two-piece set', 'Machine wash cold'],
  },
  {
    id: 'foundry-boot', name: 'Foundry Lace Boot', category: 'shoes', price: 225,
    photo: '1608256246200-53e635b5b65f', colors: [c.cognac, c.ink], sizes: mensShoes, rating: 4.7, reviews: 96,
    description: 'A rugged lace-up boot with a stitched welt, built to be resoled for years.',
    details: ['Oiled full-grain leather', 'Welted rubber sole', 'Condition regularly'],
  },
  {
    id: 'meridian-watch', name: 'Meridian Watch', category: 'accessories', price: 210, badge: 'Bestseller',
    photo: '1524592094714-0f0654e20314', colors: [c.cognac, c.ink], sizes: oneSize, rating: 4.8, reviews: 143,
    description: 'A pared-back dial, slim rose-tone case and soft leather strap. Nothing you do not need.',
    details: ['38 mm stainless steel case', 'Japanese quartz movement', '3 ATM water resistance'],
  },
  {
    id: 'rosso-gown', name: 'Rosso Evening Gown', category: 'women', price: 245,
    photo: '1595777457583-95e059d581b8', colors: [c.poppy, c.ink], sizes: apparel, rating: 4.8, reviews: 74,
    description: 'A floor-sweeping gown with a high neckline and a full, light-catching skirt.',
    details: ['Recycled satin', 'Concealed back zip', 'Dry clean only'],
  },
  {
    id: 'windsor-check-suit', name: 'Windsor Check Suit', category: 'men', price: 540,
    photo: '1594938298603-c8148c4dae35', colors: [c.navy], sizes: apparel, rating: 4.9, reviews: 52,
    description: 'A three-piece in a windowpane check with a sharp shoulder and tapered trouser.',
    details: ['Wool blend', 'Jacket, waistcoat and trouser', 'Dry clean only'],
  },
  {
    id: 'orbit-sunglasses', name: 'Orbit Round Sunglasses', category: 'accessories', price: 120,
    photo: '1511499767150-a48a237f0083', colors: [c.gold, c.ink], sizes: oneSize, rating: 4.7, reviews: 189,
    description: 'Round metal frames with deep green lenses. Light enough to forget you have them on.',
    details: ['UV400 protection', 'Adjustable nose pads', 'Hard case included'],
  },
  {
    id: 'fleur-pump', name: 'Fleur Print Pump', category: 'shoes', price: 175,
    photo: '1543163521-1bf539c55dd2', colors: [c.navy, c.poppy], sizes: womensShoes, rating: 4.6, reviews: 66,
    description: 'A pointed pump wrapped in a painterly floral, on a slender 90 mm heel.',
    details: ['Printed textile upper', 'Leather insole', '90 mm heel'],
  },
  {
    id: 'poppy-belted-dress', name: 'Poppy Belted Dress', category: 'women', price: 138,
    photo: '1572804013309-59a88b7e92f1', colors: [c.poppy], sizes: apparel, rating: 4.7, reviews: 91,
    description: 'A fit-and-flare day dress in a scattered print with a wide waist belt.',
    details: ['100% viscose', 'Removable belt', 'Hand wash'],
  },
  {
    id: 'essential-tee', name: 'Essential Heavy Tee', category: 'men', price: 42,
    photo: '1521572163474-6864f9cf17ab', colors: [c.chalk, c.ink, c.olive], sizes: apparel, rating: 4.7, reviews: 640,
    description: 'The white tee that holds its shape: dense combed cotton and a tight ribbed collar.',
    details: ['240 gsm organic cotton', 'Pre-shrunk', 'Machine wash warm'],
  },
  {
    id: 'commuter-backpack', name: 'Commuter Backpack', category: 'accessories', price: 135,
    photo: '1553062407-98eeb64c6a62', colors: [c.navy, c.ink], sizes: oneSize, rating: 4.7, reviews: 220,
    description: 'A clean-lined daypack with a padded laptop sleeve and weather-resistant shell.',
    details: ['Fits a 15 inch laptop', 'Recycled ripstop shell', '18 litre capacity'],
  },
  {
    id: 'blush-blouse', name: 'Blush Off-Shoulder Blouse', category: 'women', price: 96,
    photo: '1581044777550-4cfa60707c03', colors: [c.blush, c.chalk], sizes: apparel, rating: 4.6, reviews: 58,
    description: 'An airy dotted blouse with gathered sleeves and a relaxed off-shoulder neckline.',
    details: ['Sheer cotton voile', 'Elasticated neckline', 'Hand wash'],
  },
  {
    id: 'monk-strap', name: 'Double Monk Strap', category: 'shoes', price: 198,
    photo: '1533867617858-e7b97e060509', colors: [c.cognac, c.ink], sizes: mensShoes, rating: 4.7, reviews: 43,
    description: 'A burnished double monk with a slim last that works with tailoring or dark denim.',
    details: ['Hand-burnished calf leather', 'Leather sole', 'Shoe bags included'],
  },
  {
    id: 'washed-denim-jacket', name: 'Washed Denim Jacket', category: 'men', price: 148,
    photo: '1516257984-b1b4d707412e', colors: [c.denim, c.ink], sizes: apparel, rating: 4.7, reviews: 117,
    description: 'A pale-wash trucker jacket, broken in from the first day.',
    details: ['13 oz cotton denim', 'Button front', 'Machine wash cold'],
  },
  {
    id: 'field-jacket', name: 'Field Utility Jacket', category: 'women', price: 188,
    photo: '1544022613-e87ca75a784a', colors: [c.olive, c.ink], sizes: apparel, rating: 4.7, reviews: 69,
    description: 'An oversized utility jacket with flap pockets and a drop shoulder.',
    details: ['Waxed cotton canvas', 'Four front pockets', 'Wipe clean'],
  },
  {
    id: 'woven-satchel', name: 'Woven Satchel', category: 'accessories', price: 230,
    photo: '1590874103328-eac38a683ce7', colors: [c.tan], sizes: oneSize, rating: 4.8, reviews: 39,
    description: 'Woven willow below, smooth tan leather above. A summer bag that stays all year.',
    details: ['Leather and natural willow', 'Flap closure', 'Wipe clean'],
  },
  {
    id: 'chambray-shirt', name: 'Chambray Dot Shirt', category: 'men', price: 88,
    photo: '1596755094514-f87e34085b2c', colors: [c.denim, c.navy], sizes: apparel, rating: 4.7, reviews: 102,
    description: 'A soft chambray button-down with a fine dobby dot and three-quarter sleeve.',
    details: ['100% cotton chambray', 'Button-down collar', 'Machine wash warm'],
  },
]

export const categories = [
  { id: 'women', label: 'Women', photo: '1509631179647-0177331693ae', line: 'Fluid shapes, loud colour.' },
  { id: 'men', label: 'Men', photo: '1520975954732-35dd22299614', line: 'Leather, tailoring, ease.' },
  { id: 'shoes', label: 'Shoes', photo: '1543163521-1bf539c55dd2', line: 'Made to be walked in.' },
  { id: 'accessories', label: 'Accessories', photo: '1469334031218-e382a71b716b', line: 'The finishing move.' },
]

export const productById = Object.fromEntries(products.map((p) => [p.id, p]))
