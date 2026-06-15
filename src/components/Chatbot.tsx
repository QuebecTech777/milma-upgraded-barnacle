"use client";

import { useState } from "react";
import { MessageCircle, X, Send, Bot } from "lucide-react";

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'bot' | 'user', text: string}[]>([
    { role: 'bot', text: 'Hello! I am the Milma Support Assistant. How can I help you today?' }
  ]);
  const [input, setInput] = useState("");

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = input.trim();
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInput("");

    // Simulate bot response
    setTimeout(() => {
      let botResponse = "Our team is available 24x7. Please contact our helpline at +91 471 2302222 for immediate assistance.";
      
      const lowerInput = userMsg.toLowerCase();
      if (lowerInput.includes('ticket') || lowerInput.includes('status')) {
        botResponse = "You can track your grievance ticket status directly on our Feedback page by entering your TKT- ID.";
      } else if (lowerInput.includes('timing') || lowerInput.includes('hours')) {
        botResponse = "Our headquarters operate Mon-Sat from 9:00 AM to 5:00 PM.";
      } else if (lowerInput.includes('apply') || lowerInput.includes('agency')) {
        botResponse = "You can apply for an agency through our Service Portal under 'Agency Applications'.";
      }

      setMessages(prev => [...prev, { role: 'bot', text: botResponse }]);
    }, 600);
  };

  return (
    <>
      {/* Toggle Button */}
      <button 
        onClick={() => setIsOpen(true)}
        className={`${isOpen ? 'scale-0 opacity-0' : 'scale-100 opacity-100'} fixed bottom-6 right-6 w-14 h-14 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg flex items-center justify-center transition-all duration-300 z-50`}
        aria-label="Open support chat"
      >
        <MessageCircle className="w-6 h-6" />
      </button>

      {/* Chat Window */}
      <div 
        className={`${isOpen ? 'translate-y-0 opacity-100 pointer-events-auto' : 'translate-y-10 opacity-0 pointer-events-none'} fixed bottom-6 right-6 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-slate-200 z-50 flex flex-col overflow-hidden transition-all duration-300`}
        style={{ height: '500px', maxHeight: 'calc(100vh - 48px)' }}
      >
        <div className="bg-blue-600 text-white p-4 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-2">
            <Bot className="w-5 h-5" />
            <h3 className="font-bold text-sm">Milma Support Assistant</h3>
          </div>
          <button onClick={() => setIsOpen(false)} className="text-blue-100 hover:text-white transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 p-4 overflow-y-auto bg-slate-50 flex flex-col gap-4">
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div 
                className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm shadow-sm ${
                  msg.role === 'user' 
                    ? 'bg-blue-600 text-white rounded-br-sm' 
                    : 'bg-white border border-slate-200 text-slate-700 rounded-bl-sm'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={handleSend} className="p-3 bg-white border-t border-slate-200 flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message..."
            className="flex-1 px-4 py-2 bg-slate-50 border border-slate-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 transition"
          />
          <button 
            type="submit" 
            disabled={!input.trim()}
            className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center shrink-0 hover:bg-blue-700 transition disabled:opacity-50 disabled:hover:bg-blue-600"
          >
            <Send className="w-4 h-4 ml-0.5" />
          </button>
        </form>
      </div>
    </>
  );
}
