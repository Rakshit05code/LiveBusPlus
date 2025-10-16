import React, { useState, useEffect, useRef } from 'react';
import Icon from '../AppIcon';
import Button from '../ui/Button';
import Input from '../ui/Input';
import { chatWithAI } from '../../services/aiService';

const AIChatbot = ({ onSuggestionSelect, routeContext = {} }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [conversationHistory, setConversationHistory] = useState([]);
  const messagesEndRef = useRef(null);
  const chatInputRef = useRef(null);

  // Welcome message when chatbot is first opened
  useEffect(() => {
    if (isOpen && messages?.length === 0) {
      const welcomeMessage = {
        role: 'assistant',
        message: `नमस्ते! मैं आपका AI बस रूट असिस्टेंट हूँ। 🚌

मैं आपकी मदद कर सकता हूँ:
• बेस्ट रूट सुझाव देने में
• ट्रैफिक और भीड़ के बारे में बताने में  
• बस नंबर और टाइमिंग की जानकारी देने में
• पैसे बचाने के तरीके बताने में

कहाँ जाना है? बताइए!`,
        timestamp: new Date()?.toISOString(),
        isWelcome: true
      };
      setMessages([welcomeMessage]);
    }
  }, [isOpen, messages?.length]);

  // Scroll to bottom when new messages arrive
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Focus input when chatbot opens
  useEffect(() => {
    if (isOpen && chatInputRef?.current) {
      setTimeout(() => chatInputRef?.current?.focus(), 100);
    }
  }, [isOpen]);

  const scrollToBottom = () => {
    messagesEndRef?.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = async () => {
    if (!inputMessage?.trim() || isLoading) return;

    const userMessage = {
      role: 'user',
      message: inputMessage?.trim(),
      timestamp: new Date()?.toISOString()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    try {
      // Add context from current route search if available
      const contextualMessage = routeContext?.origin && routeContext?.destination 
        ? `${inputMessage?.trim()}\n\nContext: I'm looking for routes from ${routeContext?.origin} to ${routeContext?.destination}`
        : inputMessage?.trim();

      const response = await chatWithAI(conversationHistory, contextualMessage);

      const aiMessage = {
        role: 'assistant',
        message: response?.message,
        timestamp: response?.timestamp
      };

      setMessages(prev => [...prev, aiMessage]);
      setConversationHistory(prev => [
        ...prev,
        { role: 'user', content: contextualMessage },
        { role: 'assistant', content: response?.message }
      ]);

    } catch (error) {
      const errorMessage = {
        role: 'assistant',
        message: 'माफ़ करें, मुझे कुछ तकनीकी समस्या हो रही है। कृपया दोबारा कोशिश करें। 🙏',
        timestamp: new Date()?.toISOString(),
        isError: true
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e?.key === 'Enter' && !e?.shiftKey) {
      e?.preventDefault();
      handleSendMessage();
    }
  };

  const quickSuggestions = [
    "सबसे तेज़ रूट बताओ",
    "कम पैसे में कैसे जाऊं?",
    "भीड़ कम कब होती है?",
    "Airport कैसे जाऊं?",
    "Night bus मिलती है?"
  ];

  const handleQuickSuggestion = (suggestion) => {
    setInputMessage(suggestion);
    setTimeout(() => handleSendMessage(), 100);
  };

  const clearChat = () => {
    setMessages([]);
    setConversationHistory([]);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Chat Button */}
      {!isOpen && (
        <Button
          onClick={() => setIsOpen(true)}
          className="w-14 h-14 rounded-full bg-gradient-to-r from-primary to-secondary shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
          size="lg"
        >
          <div className="relative">
            <Icon name="MessageCircle" size={24} className="text-white" />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-success rounded-full animate-pulse"></div>
          </div>
        </Button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="w-96 h-[500px] bg-card border border-border rounded-brand-lg shadow-xl flex flex-col overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-primary to-secondary p-4 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                  <Icon name="Bot" size={16} className="text-white" />
                </div>
                <div>
                  <h3 className="font-medium">AI रूट असिस्टेंट</h3>
                  <p className="text-xs text-white/80">
                    {isLoading ? 'Typing...' : 'Online • Ready to help'}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearChat}
                  className="text-white hover:bg-white/20"
                  iconName="RotateCcw"
                  iconSize={14}
                />
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsOpen(false)}
                  className="text-white hover:bg-white/20"
                  iconName="X"
                  iconSize={16}
                />
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-muted/30">
            {messages?.map((msg, index) => (
              <div
                key={index}
                className={`flex ${msg?.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-brand-md ${
                    msg?.role === 'user' ?'bg-primary text-white ml-4'
                      : msg?.isError
                      ? 'bg-destructive/10 text-destructive border border-destructive/20'
                      : msg?.isWelcome
                      ? 'bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/20 text-foreground'
                      : 'bg-background border border-border text-foreground mr-4'
                  }`}
                >
                  <p className="text-sm whitespace-pre-wrap leading-relaxed">
                    {msg?.message}
                  </p>
                  <p className="text-xs mt-2 opacity-70">
                    {new Date(msg?.timestamp)?.toLocaleTimeString('en-IN', {
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </p>
                </div>
              </div>
            ))}

            {/* Loading indicator */}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-background border border-border p-3 rounded-brand-md mr-4">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            )}

            {/* Quick suggestions (show only when no messages or after welcome) */}
            {messages?.length <= 1 && !isLoading && (
              <div className="space-y-2">
                <p className="text-xs text-text-secondary font-medium">Quick suggestions:</p>
                <div className="flex flex-wrap gap-2">
                  {quickSuggestions?.map((suggestion, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      size="sm"
                      onClick={() => handleQuickSuggestion(suggestion)}
                      className="text-xs h-8 border-primary/20 hover:bg-primary/10"
                    >
                      {suggestion}
                    </Button>
                  ))}
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="border-t border-border p-4 bg-background">
            <div className="flex space-x-2">
              <Input
                ref={chatInputRef}
                value={inputMessage}
                onChange={(e) => setInputMessage(e?.target?.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your question in Hindi or English..."
                className="flex-1 text-sm"
                disabled={isLoading}
              />
              <Button
                onClick={handleSendMessage}
                disabled={!inputMessage?.trim() || isLoading}
                iconName="Send"
                iconSize={16}
                size="sm"
                className="px-3"
              />
            </div>
            <p className="text-xs text-text-secondary mt-2 text-center">
              Press Enter to send • AI powered by GPT-5
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIChatbot;