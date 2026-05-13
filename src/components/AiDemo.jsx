import { useState, useRef, useEffect } from 'react'
import './AiDemo.css'

export default function AiDemo() {
  const [messages, setMessages] = useState([
    { text: 'Hi! I am the Datominds AI Assistant demo.', sender: 'ai' },
    { text: 'We build custom AI bots like me trained on your own company data (PDFs, Databases, websites) to automate customer support or internal tasks.', sender: 'ai' }
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages, isTyping, isOpen])

  const handleSend = (e) => {
    e.preventDefault()
    if (!input.trim()) return

    const userMsg = { text: input, sender: 'user' }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setIsTyping(true)

    // Simulate AI response
    setTimeout(() => {
      let aiResponse = "I'm a demo! But imagine me instantly answering this based on your company's knowledge base."
      
      const q = userMsg.text.toLowerCase()
      if (q.includes('price') || q.includes('cost') || q.includes('how much')) {
        aiResponse = "A custom AI assistant like me starts at $2,000 to setup, plus a small monthly fee for API usage. We can train it on all your specific data!"
      } else if (q.includes('hello') || q.includes('hi')) {
        aiResponse = "Hello! Try asking me about our pricing or what Datominds can build for you."
      } else if (q.includes('build') || q.includes('make') || q.includes('do')) {
        aiResponse = "Datominds builds Mobile Apps, Desktop software (.exe), custom Databases, and AI Integrations! Just check our portfolio."
      }

      setMessages(prev => [...prev, { text: aiResponse, sender: 'ai' }])
      setIsTyping(false)
    }, 1500)
  }

  return (
    <>
      <button 
        className={`ai-widget-toggle ${isOpen ? 'open' : ''}`} 
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle AI Chat"
      >
        {isOpen ? (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round"/></svg>
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" strokeLinecap="round" strokeLinejoin="round"/></svg>
        )}
      </button>

      <div className={`ai-widget-window ${isOpen ? 'open' : ''}`}>
        <div className="ai-widget-header">
          <div className="ai-widget-header-info">
            <span className="ai-widget-status"></span>
            <h3>Datominds AI Demo</h3>
          </div>
          <button className="ai-widget-close" onClick={() => setIsOpen(false)}>×</button>
        </div>
        
        <div className="ai-widget-body">
          {messages.map((msg, idx) => (
            <div key={idx} className={`ai-msg ${msg.sender}`}>
              <div className="ai-msg-bubble">
                {msg.text}
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="ai-msg ai">
              <div className="ai-msg-bubble typing">
                <span></span><span></span><span></span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <form className="ai-widget-input" onSubmit={handleSend}>
          <input 
            type="text" 
            placeholder="Ask me anything..." 
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button type="submit" disabled={!input.trim()}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
        </form>
      </div>
    </>
  )
}
