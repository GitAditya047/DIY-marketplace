'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Search, Filter, ChevronDown, ChevronUp, Truck, Package, Clock, CheckCircle, XCircle, AlertCircle, MoreVertical, Eye, Download, Star, MessageSquare, RotateCcw, Box } from 'lucide-react'
import { formatCurrency, formatRelativeTime, formatDate } from '@/lib/utils'
import { cn } from '@/lib/utils'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

const mockOrders = [
  { id: 'ORD-2024-001', seller: 'Clay & Co', sellerSlug: 'clay-co', items: [{ name: 'Hand-Thrown Ceramic Mug Set', slug: 'hand-thrown-ceramic-mug-set', qty: 2, price: 48, image: '/products/mug-set.jpg', reviewStatus: 'reviewed' }], subtotal: 96, shipping: 12, tax: 8.64, total: 116.64, status: 'delivered', paymentStatus: 'paid', shippingAddress: { name: 'Sarah Chen', line1: '123 Main St', city: 'Portland', state: 'OR', zip: '97201' }, trackingNumber: '1Z999AA10123456784', carrier: 'UPS', createdAt: '2024-01-15T10:30:00Z', shippedAt: '2024-01-16T09:00:00Z', deliveredAt: '2024-01-18T14:30:00Z', estimatedDelivery: '2024-01-19' },
  { id: 'ORD-2024-002', seller: 'Timber Works', sellerSlug: 'timber-works', items: [{ name: 'Walnut Live-Edge Cutting Board', slug: 'walnut-live-edge-cutting-board', qty: 1, price: 85, image: '/products/cutting-board.jpg', reviewStatus: 'pending' }], subtotal: 85, shipping: 15, tax: 8.00, total: 108.00, status: 'shipped', paymentStatus: 'paid', shippingAddress: { name: 'Sarah Chen', line1: '123 Main St', city: 'Portland', state: 'OR', zip: '97201' }, trackingNumber: '1Z999AA10123456785', carrier: 'UPS', createdAt: '2024-01-14T14:22:00Z', shippedAt: '2024-01-15T10:00:00Z', estimatedDelivery: '2024-01-18' },
  { id: 'ORD-2024-003', seller: 'Fiber Studio', sellerSlug: 'fiber-studio', items: [{ name: 'Natural Dyed Linen Throw', slug: 'natural-dyed-linen-throw', qty: 1, price: 145, image: '/products/linen-throw.jpg', reviewStatus: 'pending' }], subtotal: 145, shipping: 0, tax: 11.60, total: 156.60, status: 'processing', paymentStatus: 'paid', shippingAddress: { name: 'Sarah Chen', line1: '123 Main St', city: 'Portland', state: 'OR', zip: '97201' }, createdAt: '2024-01-13T09:15:00Z', estimatedDelivery: '2024-01-20' },
  { id: 'ORD-2024-004', seller: 'Metal & Forge', sellerSlug: 'metal-forge', items: [{ name: 'Hammered Copper Pendant Light', slug: 'hammered-copper-pendant-light', qty: 1, price: 220, image: '/products/copper-light.jpg', reviewStatus: 'pending' }], subtotal: 220, shipping: 0, tax: 17.60, total: 237.60, status: 'cancelled', paymentStatus: 'refunded', shippingAddress: { name: 'Sarah Chen', line1: '123 Main St', city: 'Portland', state: 'OR', zip: '97201' }, createdAt: '2024-01-10T11:20:00Z', cancelledAt: '2024-01-10T15:00:00Z', refundReason: 'Seller cancelled - out of stock' },
]

const statusConfig: Record<string, { label: string; class: string; icon: React.ReactNode; nextAction?: string }> = {
  pending: { label: 'Order Placed', class: 'badge-warm', icon: <Clock className="w-3 h-3" />, nextAction: 'Awaiting seller confirmation' },
  processing: { class: 'badge-terracotta', label: 'Processing', icon: <AlertCircle className="w-3 h-3" />, nextAction: 'Seller is preparing your order' },
  shipped: { class: 'badge-sage', label: 'Shipped', icon: <Truck className="w-3 h-3" />, nextAction: 'Track your shipment' },
  delivered: { class: 'badge-blue', label: 'Delivered', icon: <Package className="w-3 h-3" />, nextAction: 'Leave a review' },
  cancelled: { class: 'badge-red', label: 'Cancelled', icon: <XCircle className="w-3 h-3" /> },
  refunded: { class: 'badge-gray', label: 'Refunded', icon: <RotateCcw className="w-3 h-3" /> },
}

const paymentStatusConfig: Record<string, { label: string; class: string }> = {
  paid: { label: 'Paid', class: 'text-sage' },
  pending: { label: 'Pending', class: 'text-terracotta' },
  refunded: { label: 'Refunded', class: 'text-warm-gray' },
  failed: { label: 'Failed', class: 'text-red' },
}

export default function AccountOrdersPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<'all' | string>('all')
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null)

  const filteredOrders = mockOrders
    .filter(o => {
      if (searchQuery && !o.id.toLowerCase().includes(searchQuery.toLowerCase()) && !o.seller.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false
      }
      if (statusFilter !== 'all' && o.status !== statusFilter) {
        return false
      }
      return true
    })

  const toggleExpand = (id: string) => {
    setExpandedOrder(prev => prev === id ? null : id)
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <section className="section">
          <div className="container">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
              <div>
                <h1 className="font-display text-display-lg text-charcoal">My Orders</h1>
                <p className="text-body-lg text-warm-gray/60 mt-1">
                  Track and manage your purchases — {mockOrders.length} orders
                </p>
              </div>
            </div>

            {/* Toolbar */}
            <div className="card p-4 mb-6">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-warm-gray/50" />
                  <input
                    type="search"
                    placeholder="Search orders by ID, seller, or product..."
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 bg-white border border-warm-gray/30 rounded-card text-charcoal placeholder-warm-gray/50 focus:border-terracotta focus:ring-2 focus:ring-terracotta/20 focus:outline-none"
                  />
                </div>

                <div className="flex items-center gap-3 flex-wrap">
                  <select
                    value={statusFilter}
                    onChange={e => setStatusFilter(e.target.value)}
                    className="px-3 py-2 bg-white border border-warm-gray/30 rounded-card text-body-sm text-charcoal focus:border-terracotta focus:ring-2 focus:ring-terracotta/20 focus:outline-none cursor-pointer"
                  >
                    <option value="all">All Statuses</option>
                    <option value="delivered">Delivered</option>
                    <option value="shipped">Shipped</option>
                    <option value="processing">Processing</option>
                    <option value="pending">Pending</option>
                    <option value="cancelled">Cancelled</option>
                  </select>

                  <button className="btn-outline">
                    <Download className="w-4 h-4" />
                    Export History
                  </button>
                </div>
              </div>
            </div>

            {/* Orders List */}
            <div className="space-y-4">
              {filteredOrders.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="card p-12 text-center"
                >
                  <svg className="w-16 h-16 mx-auto text-warm-gray/30 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                  </svg>
                  <h3 className="font-display text-lg font-semibold text-charcoal mb-2">No orders found</h3>
                  <p className="text-warm-gray/60 mb-6">{searchQuery || statusFilter !== 'all' ? 'Try adjusting your filters' : 'You haven\'t placed any orders yet'}</p>
                  {!searchQuery && statusFilter === 'all' && (
                    <Link href="/search" className="btn-primary inline-flex items-center gap-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                      Start Shopping
                    </Link>
                  )}
                </motion.div>
              ) : (
                filteredOrders.map((order, index) => (
                  <motion.article
                    key={order.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className={cn('card overflow-hidden', expandedOrder === order.id && 'border-terracotta/30')}
                  >
                    {/* Order Header */}
                    <div className="p-4 sm:p-5 border-b border-warm-gray/10">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div className="flex items-center gap-4">
                          <button
                            onClick={e => { e.stopPropagation(); toggleExpand(order.id); }}
                            className="p-1 text-warm-gray/50 hover:text-terracotta transition-colors lg:hidden"
                            aria-label={expandedOrder === order.id ? 'Collapse' : 'Expand'}
                            aria-expanded={expandedOrder === order.id}
                          >
                            {expandedOrder === order.id ? <ChevronUp className="w-6 h-6" /> : <ChevronDown className="w-6 h-6" />}
                          </button>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-mono text-body-sm text-charcoal">{order.id}</span>
                              <span className={cn(statusConfig[order.status]?.class || 'badge-warm', 'flex items-center gap-1')}>
                                {statusConfig[order.status]?.icon}
                                {statusConfig[order.status]?.label}
                              </span>
                            </div>
                            <p className="text-body-sm text-warm-gray/50 mt-0.5">Placed {formatRelativeTime(order.createdAt)}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="text-right hidden sm:block">
                            <p className="font-display text-xl font-bold text-charcoal">{formatCurrency(order.total)}</p>
                            <p className="text-body-xs text-warm-gray/50">{order.items.length} item{order.items.length !== 1 ? 's' : ''}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <Link href={`/seller/${order.sellerSlug}`} className="btn-ghost text-body-sm" target="_blank">
                              <MessageSquare className="w-4 h-4" />
                              Message
                            </Link>
                            <Link href={`/account/orders/${order.id}`} className="btn-primary text-body-sm">
                              View Details
                            </Link>
                          </div>
                        </div>
                      </div>

                      {/* Next Action */}
                      {statusConfig[order.status]?.nextAction && (
                        <div className="mt-3 p-3 bg-warm-gray/5 rounded-card flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-terracotta/15 flex items-center justify-center text-terracotta flex-shrink-0">
                            {statusConfig[order.status]?.icon}
                          </div>
                          <p className="text-body-sm text-charcoal">{statusConfig[order.status]?.nextAction}</p>
                        </div>
                      )}
                    </div>

                    {/* Order Items Preview */}
                    <div className="px-4 sm:px-5 py-4 border-b border-warm-gray/10">
                      <div className="flex flex-wrap gap-3">
                        {order.items.slice(0, 3).map((item, i) => (
                          <Link key={i} href={`/product/${item.slug}`} className="flex items-center gap-3 group" target="_blank">
                            <div className="w-14 h-14 rounded-card bg-warm-gray/10 flex-shrink-0 relative overflow-hidden">
                              <div className="absolute inset-0 bg-gradient-to-br from-terracotta/10 to-sage/10" />
                            </div>
                            <div className="flex-1 min-w-0 hidden sm:block">
                              <p className="font-medium text-charcoal truncate group-hover:text-terracotta transition-colors">{item.name}</p>
                              <p className="text-body-xs text-warm-gray/50">Qty: {item.qty} × {formatCurrency(item.price)}</p>
                            </div>
                          </Link>
                        ))}
                        {order.items.length > 3 && (
                          <div className="w-14 h-14 rounded-card bg-warm-gray/10 flex items-center justify-center text-warm-gray/50 text-body-sm">
                            +{order.items.length - 3} more
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="px-4 sm:px-5 py-4 flex flex-wrap gap-2">
                      {order.status === 'delivered' && order.items.some(i => i.reviewStatus === 'pending') && (
                        <Link href={`/account/orders/${order.id}/review`} className="btn-outline text-body-sm">
                          <Star className="w-4 h-4" />
                          Write Review
                        </Link>
                      )}
                      {order.status === 'shipped' && order.trackingNumber && (
                        <button className="btn-ghost text-body-sm">
                          <Truck className="w-4 h-4" />
                          Track Shipment
                        </button>
                      )}
                      {order.status === 'delivered' && (
                        <button className="btn-ghost text-body-sm">
                          <RotateCcw className="w-4 h-4" />
                          Reorder
                        </button>
                      )}
                      {order.status === 'cancelled' && (
                        <button className="btn-ghost text-body-sm">
                          <MessageSquare className="w-4 h-4" />
                          Contact Support
                        </button>
                      )}
                      <button className="btn-ghost text-body-sm ml-auto">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Expanded Details */}
                    {expandedOrder === order.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="bg-warm-gray/5 px-4 sm:px-5 pb-5 animate-slide-down"
                      >
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                          {/* Items Detail */}
                          <div className="md:col-span-2">
                            <h4 className="font-medium text-charcoal mb-3">Order Items</h4>
                            <div className="space-y-3">
                              {order.items.map((item, i) => (
                                <div key={i} className="flex items-center gap-3 p-3 bg-white rounded-card border border-warm-gray/10">
                                  <div className="w-12 h-12 rounded-card bg-warm-gray/10 flex-shrink-0 relative overflow-hidden">
                                    <div className="absolute inset-0 bg-gradient-to-br from-terracotta/10 to-sage/10" />
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <Link href={`/product/${item.slug}`} className="font-medium text-charcoal hover:text-terracotta truncate block" target="_blank">
                                      {item.name}
                                    </Link>
                                    <p className="text-body-xs text-warm-gray/50">Qty: {item.qty} × {formatCurrency(item.price)}</p>
                                  </div>
                                  <span className="font-medium text-charcoal">{formatCurrency(item.price * item.qty)}</span>
                                  {item.reviewStatus === 'pending' && order.status === 'delivered' && (
                                    <Link href={`/account/orders/${order.id}/review?item=${item.slug}`} className="btn-outline text-body-xs">
                                      Review
                                    </Link>
                                  )}
                                  {item.reviewStatus === 'reviewed' && (
                                    <span className="badge-sage text-body-xs flex items-center gap-1">
                                      <Star className="w-3 h-3 fill-current" />
                                      Reviewed
                                    </span>
                                  )}
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Shipping Address */}
                          <div>
                            <h4 className="font-medium text-charcoal mb-3">Shipping Address</h4>
                            <address className="text-body-sm text-warm-gray/70 not-italic bg-white rounded-card border border-warm-gray/10 p-4">
                              {order.shippingAddress.name}<br />
                              {order.shippingAddress.line1}<br />
                              {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zip}
                            </address>
                          </div>

                          {/* Order Summary */}
                          <div>
                            <h4 className="font-medium text-charcoal mb-3">Order Summary</h4>
                            <dl className="space-y-2 text-body-sm bg-white rounded-card border border-warm-gray/10 p-4">
                              <div className="flex justify-between"><dt className="text-warm-gray/60">Subtotal</dt><dd className="font-medium">{formatCurrency(order.subtotal)}</dd></div>
                              <div className="flex justify-between"><dt className="text-warm-gray/60">Shipping</dt><dd className="font-medium">{order.shipping === 0 ? 'Free' : formatCurrency(order.shipping)}</dd></div>
                              <div className="flex justify-between"><dt className="text-warm-gray/60">Tax</dt><dd className="font-medium">{formatCurrency(order.tax)}</dd></div>
                              <div className="flex justify-between border-t border-warm-gray/10 pt-2"><dt className="font-semibold">Total</dt><dd className="font-display text-lg font-bold text-charcoal">{formatCurrency(order.total)}</dd></div>
                            </dl>
                          </div>

                          {/* Tracking */}
                          {order.trackingNumber && (
                            <div className="md:col-span-2">
                              <h4 className="font-medium text-charcoal mb-3 flex items-center gap-2">
                                <Truck className="w-4 h-4 text-terracotta" />
                                Shipment Tracking
                              </h4>
                              <div className="bg-white rounded-card border border-warm-gray/10 p-4">
                                <div className="flex items-center justify-between mb-3">
                                  <div>
                                    <p className="text-body-sm text-warm-gray/60">Carrier</p>
                                    <p className="font-medium text-charcoal">{order.carrier}</p>
                                  </div>
                                  <div className="text-right">
                                    <p className="text-body-sm text-warm-gray/60">Tracking Number</p>
                                    <p className="font-mono font-medium text-charcoal">{order.trackingNumber}</p>
                                  </div>
                                </div>
                                <div className="flex items-center gap-2 text-body-sm">
                                  <span className="text-warm-gray/60">Estimated delivery:</span>
                                  <span className="font-medium text-charcoal">{order.estimatedDelivery ? formatDate(order.estimatedDelivery) : 'TBD'}</span>
                                </div>
                              </div>
                            </div>
                          )}

                          {/* Timeline */}
                          <div className="md:col-span-2">
                            <h4 className="font-medium text-charcoal mb-3">Order Timeline</h4>
                            <div className="space-y-3">
                              <TimelineEvent time={order.createdAt} title="Order placed" description={`Order ${order.id} confirmed`} icon={<Package className="w-4 h-4" />} current={order.status === 'pending'} />
                              {order.paymentStatus === 'paid' && <TimelineEvent time={order.createdAt} title="Payment confirmed" description="Payment received" icon={<CheckCircle className="w-4 h-4 text-sage" />} current={false} />}
                              {order.status !== 'pending' && <TimelineEvent time={order.shippedAt || order.createdAt} title="Processing" description="Seller preparing your order" icon={<AlertCircle className="w-4 h-4 text-terracotta" />} current={order.status === 'processing'} />}
                              {order.shippedAt && <TimelineEvent time={order.shippedAt} title="Shipped" description={`Shipped via ${order.carrier}${order.trackingNumber ? ` (${order.trackingNumber})` : ''}`} icon={<Truck className="w-4 h-4 text-sage" />} current={order.status === 'shipped'} />}
                              {order.deliveredAt && <TimelineEvent time={order.deliveredAt} title="Delivered" description="Package delivered" icon={<Package className="w-4 h-4 text-blue-600" />} current={order.status === 'delivered'} />}
                              {order.cancelledAt && <TimelineEvent time={order.cancelledAt} title="Cancelled" description={order.refundReason || 'Order cancelled'} icon={<XCircle className="w-4 h-4 text-red-600" />} current={false} />}
                              {order.status === 'refunded' && <TimelineEvent time={order.cancelledAt || order.createdAt} title="Refunded" description="Refund processed to original payment method" icon={<RotateCcw className="w-4 h-4 text-warm-gray" />} current={false} />}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </motion.article>
                ))
              )}
            </div>

            {/* Pagination */}
            <div className="mt-8 flex items-center justify-center gap-2">
              <button className="btn-ghost p-2" disabled aria-label="Previous page">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
              </button>
              <button className="btn-primary w-10 h-10">1</button>
              <button className="btn-ghost w-10 h-10">2</button>
              <button className="btn-ghost w-10 h-10">3</button>
              <span className="text-warm-gray/50 px-2">...</span>
              <button className="btn-ghost w-10 h-10">5</button>
              <button className="btn-ghost p-2" aria-label="Next page">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
              </button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

function TimelineEvent({ time, title, description, icon, current }: { time: string; title: string; description: string; icon: React.ReactNode; current: boolean }) {
  return (
    <div className="flex items-start gap-3 relative">
      <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${current ? 'bg-terracotta text-cream' : 'bg-warm-gray/10 text-warm-gray/60'} relative z-10`}>
        {icon}
      </div>
      <div className="flex-1 pt-1">
        <div className="flex items-center gap-2">
          <h5 className={`font-medium ${current ? 'text-terracotta' : 'text-charcoal'}`}>{title}</h5>
          {current && <span className="badge-terracotta text-body-xs">Current</span>}
        </div>
        <p className="text-body-sm text-warm-gray/60">{description}</p>
        <p className="text-body-xs text-warm-gray/50 mt-0.5">{formatDate(time, { hour: '2-digit', minute: '2-digit' })}</p>
      </div>
      <div className="absolute left-3 top-10 bottom-0 w-0.5 bg-warm-gray/10" aria-hidden="true" />
    </div>
  )
}