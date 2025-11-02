import React, { useState, useRef, useEffect } from 'react';
import { Message } from '../types';
import { getMentorResponse } from '../services/geminiService';
import { Send, User as UserIcon, Bot } from './common/Icons';

interface ChatMentorProps {
  domainName: string;
}

const ChatMentor: React.FC<ChatMentorProps> = ({ domainName }) => {
  const [messages, setMessages] = useState<Message[]>([
    { sender: 'ai', text: `Hello! I'm your AI Career Mentor. How can I help you with your ${domainName} journey today?` },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);
  
  // Reset chat when domain changes
  useEffect(() => {
    setMessages([
      { sender: 'ai', text: `Hello! I'm your AI Career Mentor. How can I help you with your ${domainName} journey today?` },
    ]);
  }, [domainName])

  const handleSend = async () => {
    if (input.trim() === '' || isLoading) return;

    const userMessage: Message = { 
      sender: 'user', 
      text: input,
      context: { domainName }
    };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);

    try {
      const aiResponse = await getMentorResponse(input, newMessages);
      const aiMessage: Message = { sender: 'ai', text: aiResponse };
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      const errorMessage: Message = { sender: 'ai', text: "Sorry, I couldn't connect. Please check your connection or API key and try again." };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-lg flex flex-col h-[75vh]">
      <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex items-center space-x-3">
        <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full flex items-center justify-center">
            <Bot className="w-7 h-7 text-white"/>
        </div>
        <div>
            <h2 className="text-lg font-bold text-slate-800 dark:text-white">AI Career Mentor</h2>
            <p className="text-sm text-green-500 dark:text-green-400 flex items-center"><span className="w-2 h-2 bg-green-500 rounded-full mr-1.5"></span>Online</p>
        </div>
      </div>
      <div className="flex-1 p-4 overflow-y-auto space-y-4">
        {messages.map((msg, index) => (
          <div key={index} className={`flex items-start gap-3 ${msg.sender === 'user' ? 'justify-end' : ''}`}>
            {msg.sender === 'ai' && <div className="w-8 h-8 bg-slate-200 dark:bg-slate-700 rounded-full flex items-center justify-center flex-shrink-0"><Bot className="w-5 h-5 text-slate-500 dark:text-slate-300"/></div>}
            <div
              className={`max-w-md p-3 rounded-2xl ${
                msg.sender === 'user' 
                ? 'bg-primary-500 text-white rounded-br-none' 
                : 'bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-bl-none'
              }`}
            >
              <p className="text-sm" dangerouslySetInnerHTML={{ __html: msg.text.replace(/\n/g, '<br />') }} />
            </div>
             {msg.sender === 'user' && <div className="w-8 h-8 bg-slate-200 dark:bg-slate-700 rounded-full flex items-center justify-center flex-shrink-0"><UserIcon className="w-5 h-5 text-slate-500 dark:text-slate-300"/></div>}
          </div>
        ))}
        {isLoading && (
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-slate-200 dark:bg-slate-700 rounded-full flex items-center justify-center flex-shrink-0"><Bot className="w-5 h-5 text-slate-500 dark:text-slate-300"/></div>
            <div className="max-w-sm p-3 rounded-2xl bg-slate-100 dark:bg-slate-700 rounded-bl-none">
              <div className="flex space-x-1">
                <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce"></span>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      <div className="p-4 border-t border-slate-200 dark:border-slate-700">
        <div className="relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask your mentor anything..."
            className="w-full pl-4 pr-12 py-3 bg-slate-100 dark:bg-slate-700 border-transparent text-slate-800 dark:text-slate-200 rounded-full focus:outline-none focus:ring-2 focus:ring-primary-500"
            disabled={isLoading}
          />
          <button
            onClick={handleSend}
            disabled={isLoading}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-primary-500 text-white hover:bg-primary-600 disabled:bg-slate-400 transition-all duration-200 transform hover:scale-110"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatMentor;