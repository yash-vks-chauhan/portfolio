import type { CaseStudy } from './types';

const catalogue = 'https://kalakraftdev.vercel.app/products?category=clocks';
const repository = 'https://github.com/yash-vks-chauhan/Kalakraftdev';

export const kalakraft: CaseStudy = {
  slug: 'kalakraft',
  title: 'Kalakraft · Yash Chauhan',
  description:
    'I built Kalakraft, a storefront for handmade resin art. See how the wishlist checks availability, checkout reserves stock and the seller tracks pieces running low.',
  name: 'Kalakraft',
  lead: 'A storefront for handmade resin art. I built the catalogue, checkout and seller dashboard, including the stock checks that keep two shoppers from buying the last piece.',
  leadPhone: 'Handmade resin art storefront',
  icon: { glyph: 'palette', gradient: 'radial-gradient(120% 120% at 20% 0%, #FFD58F 0%, rgba(255,213,143,0) 55%), linear-gradient(150deg, #FFB340 0%, #FF5E3A 60%, #B5341C 100%)' },
  actions: [
    { label: 'View catalogue', labelPhone: 'Open', href: catalogue, kind: 'demo', primary: true },
    { label: 'Code', href: repository, kind: 'code' },
  ],
  stats: [
    { label: 'Wishlist', value: '20 → 1', note: 'stock requests for 20 items', notePhone: 'stock requests' },
    { label: 'Checkout', value: '1', note: 'transaction per order', notePhone: 'transaction' },
    { label: 'Low stock', value: '≤ 5', note: 'pieces left in stock', notePhone: 'pieces left' },
    { label: 'Alerts', value: '2', note: 'dashboard and email', notePhone: 'channels' },
    { label: 'API routes', value: '59', note: 'Next.js route files', notePhone: 'Next.js' },
    { label: 'Data models', value: '20', note: 'Prisma · PostgreSQL' },
  ],
  preview: {
    slides: [
      {
        image: 'kalakraft-catalogue',
        alt: 'Kalakraft clock catalogue with filters for category, rating and availability alongside three resin wall clocks.',
        title: 'The catalogue.',
        caption: 'Shoppers can narrow the collection by rating and availability while comparing the colour and grain of each piece.',
        captionPhone: 'Filter by rating and availability, then compare finishes.',
      },
      {
        image: 'kalakraft-product',
        alt: 'The Amber Swirl Epoxy Wall Clock with a photo gallery, ₹1,599 price, stock status and buttons to add it to the cart or wishlist.',
        title: 'A closer look.',
        caption: 'The product page puts detail photos, materials and availability next to the choice to save the clock or add it to the cart.',
        captionPhone: 'Inspect the finish, check stock and save the clock for later.',
      },
      {
        image: 'kalakraft-store',
        alt: 'The Kalakraft home page with gold resin artwork and the heading “Functional art, poured by hand.”',
        title: 'The storefront.',
        caption: 'A close-up of the resin introduces the craft. Visitors can browse all pieces or start with a collection.',
        captionPhone: 'Browse every piece or start with a collection.',
      },
    ],
  },
  summary: {
    icon: 'box',
    gradient: 'linear-gradient(145deg, #FFB340, #E85328)',
    text: 'The clock catalogue lets shoppers filter by availability.{{cite:kalakraft-store}} I batched the wishlist’s stock checks into one request and made checkout reserve every item in the same database transaction that creates the order.{{cite:kalakraft-codebase}}',
    textPhone: 'Shoppers can filter by availability.{{cite:kalakraft-store}} The wishlist checks stock in one request. Checkout reserves the pieces and creates the order in one transaction.{{cite:kalakraft-codebase}}',
  },
  sections: [
    {
      kind: 'prose',
      id: 'problem',
      title: 'The last clock',
      phone: 1,
      paragraphs: [
        'Imagine two people looking at the same handmade clock. Both see “In stock”, both add it to their cart, and one places an order while the other is still filling in a delivery address.',
        'A stock badge can only tell you what was available when the page loaded. At checkout, the store needs to check again while it reserves the piece. If the second shopper also picked a tray, a failed order should leave that tray available.',
      ],
      paragraphsPhone: [
        'Two shoppers can see the last clock in stock at the same time. If one buys it, the other shopper’s order should stop without reserving anything else in their cart.',
      ],
    },
    {
      kind: 'constraints',
      id: 'storefront',
      title: 'Shopping for a piece',
      toc: 'Storefront',
      phone: 'more',
      items: [
        { icon: 'file-search', gradient: 'linear-gradient(145deg, #FFB340, #E85328)', title: 'Search by name.', text: 'A shopper searching for a “platter” can still find a piece listed as a tray.' },
        { icon: 'palette', gradient: 'linear-gradient(145deg, #8E8BFF, #5149C9)', title: 'See the finish.', text: 'The gallery shows each piece from several angles, with its materials listed alongside.' },
        { icon: 'eye', gradient: 'linear-gradient(145deg, #5AC8FA, #0A7CFF)', title: 'Keep the art visible.', text: 'On small screens the wishlist shows low stock beside the price, clear of the photo.' },
        { icon: 'refresh-cw', gradient: 'linear-gradient(145deg, #4CD964, #1F8F3A)', title: 'Handle a failed refresh.', text: 'If the stock lookup fails, the wishlist hides the badge until it has a count.' },
      ],
    },
    {
      kind: 'architecture',
      id: 'architecture',
      title: 'From cart to order',
      titlePhone: 'From cart to order',
      toc: 'Checkout',
      phone: 2,
      intro: 'The server calculates the total from the cart and current product prices. Inside a Prisma transaction, each stock update succeeds only if enough pieces remain.{{cite:kalakraft-codebase}}',
      diagram: {
        width: 780,
        height: 296,
        nodes: [
          { x: 8, y: 24, icon: 'list', bold: 'Read the cart', text: 'and quantities' },
          { x: 206, y: 24, icon: 'wallet', bold: 'Calculate total', text: 'with discounts' },
          { x: 404, y: 24, icon: 'database', bold: 'Reserve stock', text: 'for each item' },
          { x: 602, y: 24, icon: 'circle-check', tone: 'ok', bold: 'Create order', text: 'and commit' },
          { x: 404, y: 184, icon: 'ban', tone: 'warn', bold: 'Roll back', text: 'all reservations' },
          { x: 602, y: 184, icon: 'send', tone: 'cite', bold: 'Notify seller', text: 'in app and by email' },
        ],
        edges: [
          { x: 158, y: 64, len: 46, dir: 'right', arrow: true },
          { x: 356, y: 64, len: 46, dir: 'right', arrow: true },
          { x: 554, y: 64, len: 46, dir: 'right', arrow: true },
          { x: 475, y: 112, len: 70, dir: 'down', arrow: true },
          { x: 673, y: 112, len: 70, dir: 'down', arrow: true },
        ],
        labels: [
          { x: 555, y: 40, w: 46, text: 'ready', tone: 'ok', align: 'center' },
          { x: 487, y: 137, w: 120, text: 'insufficient stock', tone: 'warn' },
          { x: 685, y: 137, w: 82, text: '≤ 5 left', tone: 'label2' },
          { x: 8, y: 184, w: 354, size: 'note', text: 'If a clock sells out after the tray is reserved, rolling back the transaction restores the tray’s stock too.' },
        ],
        text: 'The server prices the cart, then tries to reserve each item. If any item is short, the transaction rolls back. Otherwise the order and inventory changes commit together. Low stock triggers an alert for the seller.',
      },
      steps: [
        { text: '**Price the cart** on the server, including any valid coupon.' },
        { text: '**Reserve each piece** only if enough stock remains.' },
        { text: '**Short on stock?** Roll back every reservation in this order.', tone: 'warn', icon: 'ban' },
        { text: '**All available?** Save the order and stock changes together.', tone: 'ok', icon: 'circle-check' },
        { text: '**Tell the seller** when five or fewer pieces remain.', tone: 'cite', icon: 'send' },
      ],
    },
    {
      kind: 'decisions',
      id: 'decisions',
      title: 'Decisions',
      phone: 3,
      items: [
        {
          title: 'One stock request for the wishlist',
          chose: 'Fetch product IDs and stock counts together for up to 100 saved pieces.',
          over: 'Fetching each saved product separately.',
          because: 'Opening a wishlist with 20 pieces used to trigger 20 stock requests. The cards only need a count for each product, so one request covers all 20.{{cite:kalakraft-codebase}}',
          cost: 'A failed request leaves every badge in that batch unknown. The cart still checks availability when a shopper adds a piece.',
        },
        {
          title: 'Reserve the whole cart together',
          chose: 'Use a conditional stock update for each item inside the order transaction.',
          over: 'Reading stock once and subtracting the quantities in a later step.',
          because: 'Another shopper can buy the last piece between a read and a write. Checking the quantity in the update closes that gap.',
          cost: 'If a single piece sells out, the shopper has to adjust the cart before placing the order.',
        },
      ],
    },
    {
      kind: 'prose',
      id: 'seller',
      title: 'What the seller sees',
      toc: 'Seller dashboard',
      phone: 4,
      paragraphs: [
        'After checkout, the seller gets a low-stock alert when one to five pieces remain and a separate sold-out alert at zero. Pusher delivers the update to the private admin channel, and Brevo sends an email.{{cite:kalakraft-codebase}}',
        'I also reviewed how the store separates customer and seller data. I added ownership checks for customer orders and moved private updates off public channels during a review of the store’s access controls.{{cite:kalakraft-security}}',
      ],
      paragraphsPhone: [
        'The dashboard and email alerts distinguish low stock from sold out.{{cite:kalakraft-codebase}} I also added order ownership checks and moved private updates off public channels.{{cite:kalakraft-security}}',
      ],
    },
  ],
  info: [
    { label: 'Role', value: 'Full-stack developer', phone: true },
    { label: 'Stack', value: 'Next.js 15 · TypeScript · Prisma', phone: true },
    { label: 'Database', value: 'PostgreSQL', phone: true },
    { label: 'Sign-in', value: 'Firebase Auth', phone: true },
    { label: 'Alerts', value: 'Pusher · Brevo' },
    { label: 'Store', value: 'kalakraftdev.vercel.app', href: catalogue, phone: true },
    { label: 'Repository', value: 'github.com/yash-vks-chauhan/Kalakraftdev', href: repository },
  ],
  sources: ['kalakraft-store', 'kalakraft-codebase', 'kalakraft-security'],
  more: ['pulse', 'gridee'],
};
