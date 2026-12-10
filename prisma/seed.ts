import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  // Clean up existing data
  await prisma.message.deleteMany()
  await prisma.conversation.deleteMany()
  await prisma.review.deleteMany()
  await prisma.orderItem.deleteMany()
  await prisma.order.deleteMany()
  await prisma.cartItem.deleteMany()
  await prisma.wishlistItem.deleteMany()
  await prisma.productImage.deleteMany()
  await prisma.productVariant.deleteMany()
  await prisma.product.deleteMany()
  await prisma.category.deleteMany()
  await prisma.sellerProfile.deleteMany()
  await prisma.user.deleteMany()
  await prisma.account.deleteMany()
  await prisma.session.deleteMany()
  await prisma.verificationToken.deleteMany()

  console.log('🧹 Cleaned existing data')

  // Create categories
  const categories = await Promise.all([
    prisma.category.create({ data: { name: 'Ceramics', slug: 'ceramics', description: 'Hand-thrown pottery, sculptures & tableware', sortOrder: 1 } }),
    prisma.category.create({ data: { name: 'Woodworking', slug: 'woodworking', description: 'Furniture, decor & carved accessories', sortOrder: 2 } }),
    prisma.category.create({ data: { name: 'Textiles', slug: 'textiles', description: 'Woven, knitted & dyed fabric goods', sortOrder: 3 } }),
    prisma.category.create({ data: { name: 'Metalwork', slug: 'metalwork', description: 'Forged jewelry, tools & home goods', sortOrder: 4 } }),
    prisma.category.create({ data: { name: 'Paper & Print', slug: 'paper-print', description: 'Stationery, prints & bookbinding', sortOrder: 5 } }),
    prisma.category.create({ data: { name: 'Glass', slug: 'glass', description: 'Blown glass, stained & fused pieces', sortOrder: 6 } }),
    prisma.category.create({ data: { name: 'Leather', slug: 'leather', description: 'Vegetable-tanned leather goods', sortOrder: 7 } }),
    prisma.category.create({ data: { name: 'Jewelry', slug: 'jewelry', description: 'Handcrafted jewelry & accessories', sortOrder: 8 } }),
  ])

  console.log('📦 Created categories')

  // Create demo users
  const passwordHash = await bcrypt.hash('demo1234', 12)

  const demoBuyer = await prisma.user.create({
    data: {
      email: 'buyer@demo.com',
      name: 'Demo Buyer',
      password: passwordHash,
      role: 'BUYER',
      emailVerified: new Date(),
    },
  })

  const demoSeller = await prisma.user.create({
    data: {
      email: 'seller@demo.com',
      name: 'Sarah Chen',
      password: passwordHash,
      role: 'SELLER',
      emailVerified: new Date(),
    },
  })

  const demoSeller2 = await prisma.user.create({
    data: {
      email: 'marcus@demo.com',
      name: 'Marcus Johnson',
      password: passwordHash,
      role: 'SELLER',
      emailVerified: new Date(),
    },
  })

  console.log('👥 Created demo users')

  // Create seller profiles
  await prisma.sellerProfile.create({
    data: {
      userId: demoSeller.id,
      shopName: 'Clay & Co',
      shopSlug: 'clay-co',
      description: 'Third-generation potter creating functional art for everyday rituals. Each piece is made in my Portland studio using locally sourced clays and custom-mixed glazes.',
      stripeOnboardingComplete: true,
      totalSales: 156,
      totalRevenue: 12485.00,
      rating: 4.9,
      reviewCount: 324,
    },
  })

  await prisma.sellerProfile.create({
    data: {
      userId: demoSeller2.id,
      shopName: 'Timber Works',
      shopSlug: 'timber-works',
      description: 'Sustainable furniture maker using locally sourced hardwoods from the Blue Ridge Mountains.',
      stripeOnboardingComplete: true,
      totalSales: 89,
      totalRevenue: 8540.00,
      rating: 4.8,
      reviewCount: 189,
    },
  })

  console.log('🏪 Created seller profiles')

  // Create products
  const productsData = [
    {
      title: 'Hand-Thrown Ceramic Mug Set (Set of 4)',
      slug: 'hand-thrown-ceramic-mug-set',
      description: `Each mug in this set is individually thrown on the wheel from high-fire stoneware clay. The glazes are mixed in-house and fired to 2,300°F, creating unique variations in color and texture — no two mugs are exactly alike.

Perfect for your morning coffee ritual or evening tea. The generous 14oz capacity fits comfortably in hand with a thumb rest for secure grip. Microwave and dishwasher safe.

**Care:** Dishwasher and microwave safe. Avoid thermal shock.

**Dimensions:** 3.5" diameter × 4.25" height | 14oz capacity | ~1 lb each`,
      price: 48,
      compareAtPrice: 60,
      sku: 'CC-MUG-001',
      stock: 12,
      status: 'ACTIVE' as const,
      featured: true,
      materials: ['High-fire Stoneware', 'Custom Mixed Glazes'],
      dimensions: { length: 3.5, width: 3.5, height: 4.25, weight: 1, unit: 'in/lb' },
      tags: ['mug', 'ceramic', 'kitchen', 'gift', 'stoneware', 'handmade'],
      categoryId: categories[0].id,
      sellerId: demoSeller.id,
      variants: [
        { name: 'Glaze', value: 'Oatmeal', price: 48, stock: 5 },
        { name: 'Glaze', value: 'Terracotta', price: 48, stock: 4 },
        { name: 'Glaze', value: 'Sage', price: 48, stock: 3 },
      ],
    },
    {
      title: 'Walnut Live-Edge Cutting Board',
      slug: 'walnut-live-edge-cutting-board',
      description: `Stunning live-edge cutting board crafted from a single slab of sustainably harvested Black Walnut. The natural edge preserves the tree's original shape, making each board a unique piece of functional art.

Finished with food-safe mineral oil and beeswax blend. Double-sided use — one side for cutting, one for serving.

**Care:** Hand wash only. Oil monthly with food-grade mineral oil.

**Dimensions:** 18" × 12" × 1.5" | ~4 lbs`,
      price: 85,
      sku: 'TW-CUT-002',
      stock: 5,
      status: 'ACTIVE' as const,
      featured: true,
      materials: ['Black Walnut', 'Food-Safe Mineral Oil & Beeswax'],
      dimensions: { length: 18, width: 12, height: 1.5, weight: 4, unit: 'in/lb' },
      tags: ['cutting board', 'walnut', 'kitchen', 'live edge', 'serving'],
      categoryId: categories[1].id,
      sellerId: demoSeller2.id,
    },
    {
      title: 'Natural Dyed Linen Throw',
      slug: 'natural-dyed-linen-throw',
      description: `Luxuriously soft throw blanket woven from 100% European flax linen, dyed using traditional natural dye techniques. The indigo dye is extracted from Japanese indigo (Persicaria tinctoria) grown in our dye garden.

Pre-washed for incredible softness that improves with every wash. Generous size perfect for draping over a sofa or layering on a bed.

**Care:** Machine wash cold, tumble dry low. Avoid bleach.

**Dimensions:** 50" × 70" | ~2 lbs`,
      price: 145,
      sku: 'FS-THR-003',
      stock: 8,
      status: 'ACTIVE' as const,
      featured: true,
      materials: ['European Flax Linen', 'Japanese Indigo', 'Natural Mordants'],
      dimensions: { length: 70, width: 50, height: 0.25, weight: 2, unit: 'in/lb' },
      tags: ['throw', 'linen', 'home', 'natural dye', 'indigo', 'textile'],
      categoryId: categories[2].id,
      sellerId: demoSeller.id,
    },
    {
      title: 'Ceramic Planter with Drainage',
      slug: 'ceramic-planter-with-drainage',
      description: `Wheel-thrown planter with integrated drainage hole and matching saucer. The unglazed interior promotes healthy root aeration while the exterior features our signature reactive glaze.

Perfect for succulents, herbs, or small houseplants. Each planter varies slightly in glaze pattern.

**Care:** Frost resistant. Drainage hole prevents overwatering.

**Dimensions:** 6" diameter × 5.5" height | Saucer: 5.5" diameter`,
      price: 38,
      compareAtPrice: 48,
      sku: 'CC-PLN-004',
      stock: 0,
      status: 'SOLD_OUT' as const,
      materials: ['High-fire Stoneware', 'Reactive Glaze'],
      dimensions: { length: 6, width: 6, height: 5.5, weight: 2, unit: 'in/lb' },
      tags: ['planter', 'ceramic', 'plants', 'garden', 'drainage'],
      categoryId: categories[0].id,
      sellerId: demoSeller.id,
      variants: [
        { name: 'Glaze', value: 'Oatmeal', price: 38, stock: 0 },
        { name: 'Glaze', value: 'Terracotta', price: 38, stock: 0 },
        { name: 'Glaze', value: 'Sage', price: 38, stock: 0 },
      ],
    },
    {
      title: 'Hand-Carved Wooden Spoon Set (Set of 3)',
      slug: 'hand-carved-wooden-spoon-set',
      description: `Set of three cooking spoons hand-carved from sustainably sourced Cherry wood. Each spoon is shaped for a specific purpose: stirring, tasting, and serving.

Finished with food-safe walnut oil. The wood's natural antimicrobial properties make these ideal for daily kitchen use.

**Care:** Hand wash. Oil occasionally with food-grade oil.

**Dimensions:** Stirring: 12" | Tasting: 10" | Serving: 13"`,
      price: 42,
      sku: 'TW-SPN-005',
      stock: 15,
      status: 'ACTIVE' as const,
      materials: ['Cherry Wood', 'Food-Safe Walnut Oil'],
      dimensions: { length: 13, width: 2.5, height: 1, weight: 0.5, unit: 'in/lb' },
      tags: ['spoon', 'wood', 'kitchen', 'utensil', 'cherry', 'cooking'],
      categoryId: categories[1].id,
      sellerId: demoSeller2.id,
    },
    {
      title: 'Hammered Copper Pendant Light',
      slug: 'hammered-copper-pendant-light',
      description: `Hand-hammered copper pendant light with warm, glowing patina. Each piece is individually shaped and hammered, creating a unique texture that catches and diffuses light beautifully.

Includes 6ft cloth-covered cord and canopy kit. Compatible with standard E26 bulbs (not included). Dimmable.

**Care:** Wipe with soft dry cloth. Patina will deepen naturally over time.

**Dimensions:** 10" diameter × 8" height | Cord: 6ft`,
      price: 220,
      compareAtPrice: 280,
      sku: 'MF-LGT-006',
      stock: 3,
      status: 'ACTIVE' as const,
      featured: true,
      materials: ['Pure Copper', 'Brass Hardware', 'Cloth-Covered Cord'],
      dimensions: { length: 10, width: 10, height: 8, weight: 3, unit: 'in/lb' },
      tags: ['lighting', 'copper', 'pendant', 'home', 'hammered', 'copper'],
      categoryId: categories[3].id,
      sellerId: demoSeller.id,
    },
  ]

  for (const productData of productsData) {
    const { variants, ...product } = productData
    const createdProduct = await prisma.product.create({ data: product })

    if (variants && variants.length > 0) {
      await Promise.all(variants.map(v => prisma.productVariant.create({ data: { ...v, productId: createdProduct.id } })))
    }

    // Create placeholder images
    await prisma.productImage.createMany({
      data: [
        { productId: createdProduct.id, url: `/products/${createdProduct.slug}-1.jpg`, alt: createdProduct.title, position: 0 },
        { productId: createdProduct.id, url: `/products/${createdProduct.slug}-2.jpg`, alt: `${createdProduct.title} - detail`, position: 1 },
      ],
    })
  }

  console.log('🛍️ Created products')

  // Create demo orders
  const order = await prisma.order.create({
    data: {
      orderNumber: 'MB-2024-001',
      status: 'DELIVERED',
      subtotal: 96,
      tax: 8.64,
      shipping: 12,
      total: 116.64,
      currency: 'USD',
      buyerId: demoBuyer.id,
      sellerId: demoSeller.id,
      shippingAddress: { name: 'Demo Buyer', line1: '123 Main St', city: 'Portland', state: 'OR', postalCode: '97201', country: 'US' },
      billingAddress: { name: 'Demo Buyer', line1: '123 Main St', city: 'Portland', state: 'OR', postalCode: '97201', country: 'US' },
      shippedAt: new Date('2024-01-16T09:00:00Z'),
      deliveredAt: new Date('2024-01-18T14:30:00Z'),
      items: {
        create: [
          { productId: (await prisma.product.findFirst({ where: { slug: 'hand-thrown-ceramic-mug-set' } }))!.id, quantity: 2, price: 48, total: 96 },
        ],
      },
    },
  })

  // Create review
  const mugProduct = await prisma.product.findFirst({ where: { slug: 'hand-thrown-ceramic-mug-set' } })
  if (mugProduct) {
    await prisma.review.create({
      data: {
        rating: 5,
        title: 'Perfect morning mugs',
        content: 'These are exactly what I was looking for. The weight feels substantial but not heavy, and the thumb rest is a game changer. The oatmeal glaze is beautiful in person — warm and organic.',
        verified: true,
        buyerId: demoBuyer.id,
        sellerId: demoSeller.id,
        productId: mugProduct.id,
        orderId: order.id,
      },
    })
  }

  console.log('📦 Created demo orders & reviews')

  // Create conversations
  const conversation = await prisma.conversation.create({
    data: {
      user1Id: demoBuyer.id,
      user2Id: demoSeller.id,
      productId: mugProduct?.id,
      lastMessage: 'Yes! I have 4 sets in the terracotta glaze ready to ship.',
      lastMessageAt: new Date('2024-01-15T14:27:00Z'),
    },
  })

  await prisma.message.createMany({
    data: [
      { content: 'Hi! Is the terracotta glaze still available?', senderId: demoBuyer.id, receiverId: demoSeller.id, conversationId: conversation.id, read: true },
      { content: 'Yes! I have 4 sets in the terracotta glaze ready to ship.', senderId: demoSeller.id, receiverId: demoBuyer.id, conversationId: conversation.id, read: true },
      { content: 'Perfect! Do you offer gift wrapping?', senderId: demoBuyer.id, receiverId: demoSeller.id, conversationId: conversation.id, read: false },
      { content: 'Also, how long does shipping to Portland usually take?', senderId: demoBuyer.id, receiverId: demoSeller.id, conversationId: conversation.id, read: false },
    ],
  })

  console.log('💬 Created conversations & messages')

  console.log('✅ Seeding complete!')
  console.log('')
  console.log('Demo accounts:')
  console.log('  Buyer:  buyer@demo.com / demo1234')
  console.log('  Seller: seller@demo.com / demo1234')
  console.log('  Seller: marcus@demo.com / demo1234')
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })