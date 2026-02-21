import { useEffect, useRef, useState } from 'react'
import './App.css'

type Message = {
  id: string
  role: 'bot' | 'user'
  text: string
}

const createId = () => `m-${Date.now()}-${Math.random().toString(16).slice(2)}`

const WELCOME: Message = {
  id: 'm-welcome',
  role: 'bot',
  text: "Hello! I'm SumGTP. How can I help you today?",
}

const BOT_RESPONSES = [
  "That's an interesting question. Let me think about that\u2026",
  "Great point! Here's what I think: it depends on the context.",
  "I understand. Could you tell me a bit more so I can give you a better answer?",
  "Thanks for sharing that. Based on what you've said, I'd suggest exploring multiple perspectives.",
  "Absolutely! That's something I can help you with.",
  "Good question. The short answer is: it varies, but generally speaking, yes.",
  "I'm here to help! Let me know if you'd like me to elaborate further.",
  "That makes sense. I'd be happy to dig deeper into that topic.",
]

function getBotReply(): string {
  return BOT_RESPONSES[Math.floor(Math.random() * BOT_RESPONSES.length)]
}

function BotIcon() {
  return (
    <svg className="bot-icon" viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <rect width="40" height="40" rx="12" fill="rgba(74,222,128,0.15)" />
      <circle cx="20" cy="15" r="5" fill="#4ade80" />
      <rect x="11" y="22" width="18" height="3" rx="1.5" fill="#4ade80" opacity="0.7" />
      <rect x="13" y="27" width="14" height="3" rx="1.5" fill="#4ade80" opacity="0.4" />
    </svg>
  )
}

function App() {
  const [messages, setMessages] = useState<Message[]>([WELCOME])
  const [inputValue, setInputValue] = useState('')
  const [isThinking, setIsThinking] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isThinking])

  const sendMessage = (text: string) => {
    const trimmed = text.trim()
    if (!trimmed || isThinking) return

    const userMsg: Message = { id: createId(), role: 'user', text: trimmed }
    setMessages((prev) => [...prev, userMsg])
    setInputValue('')
    setIsThinking(true)

    setTimeout(() => {
      const botMsg: Message = { id: createId(), role: 'bot', text: getBotReply() }
      setMessages((prev) => [...prev, botMsg])
      setIsThinking(false)
    }, 900 + Math.random() * 600)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    sendMessage(inputValue)
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage(inputValue)
    }
  }

  const handleNewChat = () => {
    setMessages([WELCOME])
    setIsThinking(false)
    setInputValue('')
    inputRef.current?.focus()
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="brand-mark" aria-hidden="true" />
          <span className="brand-name">SumGTP</span>
        </div>
        <button className="new-chat-btn" onClick={handleNewChat} type="button">
          <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M10 4v12M4 10h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          New Chat
        </button>
        <div className="sidebar-section-label">Recent</div>
        <div className="sidebar-history">
          {['How does AI work?', 'Explain quantum physics', 'Write me a poem'].map(
            (title) => (
              <button key={title} className="history-item" type="button">
                <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path
                    d="M4 4h12a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1H7l-4 3V5a1 1 0 0 1 1-1Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                </svg>
                {title}
              </button>
            ),
          )}
        </div>
      </aside>

      <div className="main">
        <header className="main-header">
          <span className="header-model">SumGTP</span>
          <div className="header-avatar" aria-hidden="true" />
        </header>

        <main className="messages-area">
          <div className="messages-inner">
            {messages.map((msg) => (
              <div key={msg.id} className={`message message-${msg.role}`}>
                {msg.role === 'bot' && <BotIcon />}
                <div className="bubble">{msg.text}</div>
              </div>
            ))}

            {isThinking && (
              <div className="message message-bot">
                <BotIcon />
                <div className="bubble thinking">
                  <span /><span /><span />
                </div>
              </div>
            )}

            <div ref={bottomRef} />
          </div>
        </main>

        <footer className="composer">
          <form className="composer-form" onSubmit={handleSubmit}>
            <textarea
              ref={inputRef}
              className="composer-input"
              placeholder="Message SumGTP..."
              value={inputValue}
              rows={1}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
            />
            <button
              className="send-btn"
              type="submit"
              disabled={!inputValue.trim() || isThinking}
              aria-label="Send"
            >
              <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M3 10 17 3l-5 7 5 7L3 10Z" fill="currentColor" />
              </svg>
            </button>
          </form>
          <p className="disclaimer">SumGTP can make mistakes. Verify important info.</p>
        </footer>
      </div>
    </div>
  )
}

export default App
