'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Search, ChevronRight, Clock, Check, MessageSquare, X, Paperclip, Send, Smile, MoreVertical, ArrowLeft } from 'lucide-react'
import { formatRelativeTime } from '@/lib/utils'
import { cn } from '@/lib/utils'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

const mockConversations = [
  {
    id: '1',
    seller: { name: 'Sarah Chen', shopName: 'Clay & Co', slug: 'clay-co', avatar: '/avatars/sarah-chen.jpg' },
    product: { title: 'Hand-Thrown Ceramic Mug Set', slug: 'hand-thrown-ceramic-mug-set', image: '/products/mug-set.jpg' },
    lastMessage: 'Yes! I have 4 sets in the terracotta glaze ready to ship.',
    lastMessageTime: '2024-01-15T14:27:00Z',
    unread: 1,
    orderId: 'ORD-2024-001',
    isSeller: true,
  },
  {
    id: '2',
    seller: { name: 'Marcus Johnson', shopName: 'Timber Works', slug: 'timber-works', avatar: '/avatars/marcus-johnson.jpg' },
    product: { title: 'Walnut Live-Edge Cutting Board', slug: 'walnut-live-edge-cutting-board', image: '/products/cutting-board.jpg' },
    lastMessage: 'Thanks for the quick shipping! The board arrived in perfect condition.',
    lastMessageTime: '2024-01-14T10:15:00Z',
    unread: 0,
    orderId: 'ORD-2024-002',
    isSeller: true,
  },
  {
    id: '3',
    seller: { name: 'Elena Rodriguez', shopName: 'Fiber Studio', slug: 'fiber-studio', avatar: '/avatars/elena-rodriguez.jpg' },
    product: { title: 'Natural Dyed Linen Throw', slug: 'natural-dyed-linen-throw', image: '/products/linen-throw.jpg' },
    lastMessage: 'Could you tell me the exact dimensions? I want to make sure it fits my sofa.',
    lastMessageTime: '2024-01-13T16:45:00Z',
    unread: 0,
    orderId: null,
    isSeller: true,
  },
  {
    id: '4',
    seller: { name: 'David Park', shopName: 'Metal & Forge', slug: 'metal-forge', avatar: '/avatars/david-park.jpg' },
    product: { title: 'Hand-Carved Wooden Spoon Set', slug: 'hand-carved-wooden-spoon-set', image: '/products/wooden-spoons.jpg' },
    lastMessage: 'Perfect! Thank you for the customization.',
    lastMessageTime: '2024-01-12T09:20:00Z',
    unread: 0,
    orderId: 'ORD-2024-004',
    isSeller: true,
  },
]

const mockMessages: Record<string, Array<{ id: string; sender: 'buyer' | 'seller'; content: string; time: string; read: boolean }>> = {
  '1': [
    { id: '1', sender: 'buyer', content: 'Hi! Is the terracotta glaze still available?', time: '2024-01-15T14:25:00Z', read: true },
    { id: '2', sender: 'seller', content: 'Yes! I have 4 sets in the terracotta glaze ready to ship.', time: '2024-01-15T14:27:00Z', read: true },
    { id: '3', sender: 'buyer', content: 'Perfect! Do you offer gift wrapping?', time: '2024-01-15T14:30:00Z', read: false },
    { id: '4', sender: 'buyer', content: 'Also, how long does shipping to Portland usually take?', time: '2024-01-15T14:31:00Z', read: false },
  ],
  '2': [
    { id: '1', sender: 'buyer', content: 'Hi, when will my order ship?', time: '2024-01-14T09:00:00Z', read: true },
    { id: '2', sender: 'seller', content: 'Shipping today! Tracking will be available by evening.', time: '2024-01-14T09:30:00Z', read: true },
    { id: '3', sender: 'buyer', content: 'Great, thanks!', time: '2024-01-14T10:15:00Z', read: true },
  ],
  '3': [
    { id: '1', sender: 'buyer', content: 'Could you tell me the exact dimensions?', time: '2024-01-13T16:45:00Z', read: true },
    { id: '2', sender: 'seller', content: 'Sure! It\'s 50" x 60" - perfect for a throw.', time: '2024-01-13T17:00:00Z', read: true },
  ],
  '4': [
    { id: '1', sender: 'buyer', content: 'Can you engrave initials on the spoons?', time: '2024-01-12T08:00:00Z', read: true },
    { id: '2', sender: 'seller', content: 'Absolutely! What initials would you like?', time: '2024-01-12T08:30:00Z', read: true },
    { id: '3', sender: 'buyer', content: 'J.R. please', time: '2024-01-12T09:00:00Z', read: true },
    { id: '4', sender: 'seller', content: 'Perfect! I\'ll have them ready to ship tomorrow.', time: '2024-01-12T09:20:00Z', read: true },
  ],
}

export default function AccountMessagesPage() {
  const [selectedConversation, setSelectedConversation] = useState<string | null>('1')
  const [searchQuery, setSearchQuery] = useState('')
  const [newMessage, setNewMessage] = useState('')
  const [showProductInfo, setShowProductInfo] = useState(true)
  const [mobileView, setMobileView] = useState<'list' | 'chat'>('list')

  const filteredConversations = mockConversations.filter(c =>
    c.seller.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.seller.shopName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.lastMessage.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const conversation = mockConversations.find(c => c.id === selectedConversation)
  const messages = conversation ? mockMessages[conversation.id] : []

  const handleSendMessage = () => {
    if (newMessage.trim() && conversation) {
      // In production: send via API / websocket
      setNewMessage('')
    }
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
                <h1 className="font-display text-display-lg text-charcoal">Messages</h1>
                <p className="text-body-lg text-warm-gray/60 mt-1">
                  Communicate with makers — {mockConversations.filter(c => c.unread > 0).length} unread
                </p>
              </div>
            </div>

            {/* Desktop Layout */}
            <div className="hidden lg:grid lg:grid-cols-4 gap-6">
              {/* Conversations List */}
              <motion.aside className="lg:col-span-1 card overflow-hidden flex flex-col" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
                <div className="p-4 border-b border-warm-gray/20">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-warm-gray/50" />
                    <input
                      type="search"
                      placeholder="Search conversations..."
                      value={searchQuery}
                      onChange={e => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 bg-white border border-warm-gray/30 rounded-card text-charcoal placeholder-warm-gray/50 focus:border-terracotta focus:ring-2 focus:ring-terracotta/20 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto divide-y divide-warm-gray/10">
                  {filteredConversations.length === 0 ? (
                    <div className="p-8 text-center">
                      <MessageSquare className="w-12 h-12 mx-auto text-warm-gray/30 mb-3" />
                      <p className="text-warm-gray/60">No conversations found</p>
                    </div>
                  ) : (
                    filteredConversations.map((conv) => (
                      <Link
                        key={conv.id}
                        href={`/account/messages?conversation=${conv.id}`}
                        className={cn(
                          'block p-4 hover:bg-warm-gray/5 transition-colors',
                          selectedConversation === conv.id && 'bg-terracotta/5 border-l-2 border-terracotta'
                        )}
                        onClick={e => { e.preventDefault(); setSelectedConversation(conv.id); }}
                      >
                        <div className="flex items-start gap-3">
                          <div className="relative flex-shrink-0">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-terracotta/20 to-sage/20 flex items-center justify-center overflow-hidden">
                              <span className="font-display font-bold text-terracotta">{conv.seller.name.charAt(0)}</span>
                            </div>
                            {conv.unread > 0 && (
                              <span className="absolute -top-1 -right-1 w-5 h-5 bg-terracotta text-cream text-body-xs font-medium rounded-full flex items-center justify-center">
                                {conv.unread > 9 ? '9+' : conv.unread}
                              </span>
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <p className="font-medium text-charcoal truncate">{conv.seller.name}</p>
                                <p className="text-body-xs text-warm-gray/50 truncate">{conv.seller.shopName}</p>
                              </div>
                              <span className="text-body-xs text-warm-gray/50 shrink-0">{formatRelativeTime(conv.lastMessageTime)}</span>
                            </div>
                            <p className="text-body-sm text-warm-gray/60 truncate mt-1">{conv.lastMessage}</p>
                          </div>
                        </div>
                      </Link>
                    ))
                  )}
                </div>
              </motion.aside>

              {/* Chat Area */}
              <motion.section className="lg:col-span-3 card flex flex-col" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                {conversation ? (
                  <>
                    {/* Chat Header */}
                    <div className="p-4 border-b border-warm-gray/20 flex items-center gap-4">
                      <div className="relative">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-terracotta/20 to-sage/20 flex items-center justify-center">
                          <span className="font-display font-bold text-terracotta text-xl">{conversation.seller.name.charAt(0)}</span>
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <Link href={`/seller/${conversation.seller.slug}`} className="font-medium text-charcoal hover:text-terracotta truncate block">
                          {conversation.seller.name}
                        </Link>
                        <div className="flex items-center gap-2 text-body-xs text-warm-gray/50">
                          <span>Shop: </span>
                          <Link href={`/seller/${conversation.seller.slug}`} className="font-medium text-terracotta hover:underline">{conversation.seller.shopName}</Link>
                        </div>
                      </div>
                      {/* Product Info Toggle */}
                      <button
                        onClick={() => setShowProductInfo(!showProductInfo)}
                        className="btn-ghost p-2"
                        aria-expanded={showProductInfo}
                        aria-label={showProductInfo ? 'Hide product info' : 'Show product info'}
                      >
                        <ChevronRight className={cn('w-5 h-5 transition-transform', showProductInfo && 'rotate-90')} />
                      </button>
                    </div>

                    {/* Product Info Panel */}
                    {showProductInfo && (
                      <div className="p-4 border-b border-warm-gray/20 bg-warm-gray/5">
                        <Link href={`/product/${conversation.product.slug}`} className="flex items-center gap-3" target="_blank">
                          <div className="w-12 h-12 rounded-card bg-warm-gray/10 flex-shrink-0 relative overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-br from-terracotta/10 to-sage/10" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-charcoal truncate">{conversation.product.title}</p>
                            <p className="text-body-xs text-warm-gray/50">View product details</p>
                          </div>
                        </Link>
                      </div>
                    )}

                    {/* Messages */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-4" id="messages-container">
                      {messages.map((msg) => (
                        <motion.div
                          key={msg.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className={cn('flex gap-3', msg.sender === 'buyer' && 'flex-row-reverse')}
                        >
                          {msg.sender === 'seller' && (
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-terracotta/20 to-sage/20 flex items-center justify-center flex-shrink-0">
                              <span className="font-display font-bold text-terracotta text-sm">{conversation.seller.name.charAt(0)}</span>
                            </div>
                          )}
                          <div className={cn(
                            'max-w-[70%] rounded-2xl px-4 py-2',
                            msg.sender === 'seller'
                              ? 'bg-warm-gray/10 text-charcoal rounded-bl-sm'
                              : 'bg-terracotta text-cream rounded-br-sm'
                          )}>
                            <p className="text-body-sm">{msg.content}</p>
                            <div className={cn('flex items-center gap-1 mt-1 text-[10px]', msg.sender === 'seller' ? 'text-warm-gray/40' : 'text-terracotta/70')}>
                              <span>{formatRelativeTime(msg.time).replace(' ago', '')}</span>
                          {msg.sender === 'buyer' && msg.read && <Check className="w-3 h-3" />}
                        </div>
                          </div>
                    {msg.sender === 'buyer' && (
                      <div className="w-8 h-8 rounded-full bg-terracotta/15 flex items-center justify-center flex-shrink-0">
                        <span className="font-display font-bold text-terracotta text-sm">Y</span>
                      </div>
                    )}
                  </motion.div>
                      ))}
                <div ref={el => el?.scrollIntoView()} />
            </div>

            {/* Message Input */}
            <div className="p-4 border-t border-warm-gray/20">
              <div className="flex items-end gap-3">
                <button className="btn-ghost p-2" aria-label="Attach file">
                  <Paperclip className="w-5 h-5" />
                </button>
                <button className="btn-ghost p-2" aria-label="Add emoji">
                  <Smile className="w-5 h-5" />
                </button>
                <div className="flex-1 relative">
                  <textarea
                    value={newMessage}
                    onChange={e => setNewMessage(e.target.value)}
                    placeholder="Type a message..."
                    rows={1}
                    className="w-full px-4 py-2.5 bg-white border border-warm-gray/30 rounded-card text-charcoal placeholder-warm-gray/50 focus:border-terracotta focus:ring-2 focus:ring-terracotta/20 focus:outline-none resize-none max-h-32"
                    onKeyDown={e => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault()
                        handleSendMessage()
                      }
                    }}
                  />
                </div>
                <button
                  onClick={handleSendMessage}
                  disabled={!newMessage.trim()}
                  className="btn-primary p-2 disabled:opacity-50"
                  aria-label="Send message"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              {/* Empty State */}
            <div className="text-center p-8">
              <MessageSquare className="w-16 h-16 mx-auto text-warm-gray/30 mb-4" />
              <h3 className="font-display text-lg font-semibold text-charcoal mb-2">Select a conversation</h3>
              <p className="text-warm-gray/60">Choose a conversation from the left to start messaging</p>
            </div>
          </div>
                )}
        </motion.section>
    </div>

            {/* Mobile Layout */ }
  <div className="lg:hidden">
    {mobileView === 'list' ? (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="card overflow-hidden"
      >
        <div className="p-4 border-b border-warm-gray/20">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-warm-gray/50" />
            <input
              type="search"
              placeholder="Search conversations..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white border border-warm-gray/30 rounded-card text-charcoal placeholder-warm-gray/50 focus:border-terracotta focus:ring-2 focus:ring-terracotta/20 focus:outline-none"
            />
          </div>
        </div>

        <div className="divide-y divide-warm-gray/10">
          {filteredConversations.map((conv) => (
            <button
              key={conv.id}
              onClick={() => { setSelectedConversation(conv.id); setMobileView('chat'); }}
              className="w-full p-4 text-left hover:bg-warm-gray/5 transition-colors"
            >
              <div className="flex items-start gap-3">
                <div className="relative flex-shrink-0">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-terracotta/20 to-sage/20 flex items-center justify-center overflow-hidden">
                    <span className="font-display font-bold text-terracotta">{conv.seller.name.charAt(0)}</span>
                  </div>
                  {conv.unread > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-terracotta text-cream text-body-xs font-medium rounded-full flex items-center justify-center">
                      {conv.unread > 9 ? '9+' : conv.unread}
                    </span>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-medium text-charcoal truncate">{conv.seller.name}</p>
                      <p className="text-body-xs text-warm-gray/50 truncate">{conv.seller.shopName}</p>
                    </div>
                    <span className="text-body-xs text-warm-gray/50 shrink-0">{formatRelativeTime(conv.lastMessageTime)}</span>
                  </div>
                  <p className="text-body-sm text-warm-gray/60 truncate mt-1">{conv.lastMessage}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </motion.div>
    ) : (
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="card flex flex-col h-[calc(100vh-4rem-32px)]"
      >
        {/* Mobile Chat Header */}
        <div className="p-4 border-b border-warm-gray/20 flex items-center gap-3">
          <button onClick={() => setMobileView('list')} className="btn-ghost p-2" aria-label="Back to conversations">
            <ArrowLeft className="w-5 h-5" />
          </button>
          {conversation && (
            <>
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-terracotta/20 to-sage/20 flex items-center justify-center flex-shrink-0">
                <span className="font-display font-bold text-terracotta">{conversation.seller.name.charAt(0)}</span>
              </div>
              <div className="flex-1 min-w-0">
                <Link href={`/seller/${conversation.seller.slug}`} className="font-medium text-charcoal hover:text-terracotta truncate block">
                  {conversation.seller.name}
                </Link>
                <p className="text-body-xs text-warm-gray/50">{conversation.seller.shopName}</p>
              </div>
            </>
          )}
        </div>

        {/* Product Info */}
        {conversation && showProductInfo && (
          <div className="p-4 border-b border-warm-gray/20 bg-warm-gray/5">
            <Link href={`/product/${conversation.product.slug}`} className="flex items-center gap-3" target="_blank">
              <div className="w-10 h-10 rounded-card bg-warm-gray/10 flex-shrink-0 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-terracotta/10 to-sage/10" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-charcoal truncate">{conversation.product.title}</p>
                <p className="text-body-xs text-warm-gray/50">View product</p>
              </div>
            </Link>
          </div>
        )}

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4" id="messages-container-mobile">
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn('flex gap-3', msg.sender === 'buyer' && 'flex-row-reverse')}
            >
              {msg.sender === 'seller' && (
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-terracotta/20 to-sage/20 flex items-center justify-center flex-shrink-0">
                  <span className="font-display font-bold text-terracotta text-sm">{conversation?.seller.name.charAt(0)}</span>
                </div>
              )}
              <div className={cn(
                'max-w-[75%] rounded-2xl px-4 py-2',
                msg.sender === 'seller'
                  ? 'bg-warm-gray/10 text-charcoal rounded-bl-sm'
                  : 'bg-terracotta text-cream rounded-br-sm'
              )}>
                <p className="text-body-sm">{msg.content}</p>
                <div className={cn('flex items-center gap-1 mt-1 text-[10px]', msg.sender === 'seller' ? 'text-warm-gray/40' : 'text-terracotta/70')}>
                  <span>{formatRelativeTime(msg.time).replace(' ago', '')}</span>
              {msg.sender === 'buyer' && msg.read && <Check className="w-3 h-3" />}
            </div>
                        </div>
        {msg.sender === 'buyer' && (
          <div className="w-8 h-8 rounded-full bg-terracotta/15 flex items-center justify-center flex-shrink-0">
            <span className="font-display font-bold text-terracotta text-sm">Y</span>
          </div>
        )}
      </motion.div>
    ))}
    <div ref={el => el?.scrollIntoView()} />
  </div>

  {/* Message Input */ }
  <div className="p-4 border-t border-warm-gray/20">
    <div className="flex items-end gap-3">
      <button className="btn-ghost p-2" aria-label="Attach file"><Paperclip className="w-5 h-5" /></button>
      <button className="btn-ghost p-2" aria-label="Add emoji"><Smile className="w-5 h-5" /></button>
      <div className="flex-1 relative">
        <textarea
          value={newMessage}
          onChange={e => setNewMessage(e.target.value)}
          placeholder="Type a message..."
          rows={1}
          className="w-full px-4 py-2.5 bg-white border border-warm-gray/30 rounded-card text-charcoal placeholder-warm-gray/50 focus:border-terracotta focus:ring-2 focus:ring-terracotta/20 focus:outline-none resize-none max-h-32"
          onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSendMessage(); } }}
        />
      </div>
      <button onClick={handleSendMessage} disabled={!newMessage.trim()} className="btn-primary p-2 disabled:opacity-50" aria-label="Send message">
        <Send className="w-5 h-5" />
      </button>
    </div>
  </div>
                </motion.div>
              )}
            </div>
          </div>
        </section>
      </main>
  <Footer />
    </div>
  )
}