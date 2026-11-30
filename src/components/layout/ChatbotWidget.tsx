"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { MessageSquare, X, Send, ArrowUpRight, User, PhoneCall } from "lucide-react";
import { usePathname } from "next/navigation";
import {
  processChatbotMessage,
  ProjectLeadContext,
} from "@/lib/chatbot/chatbotEngine";
import { buildWhatsAppLink } from "@/lib/nepal/whatsapp";

interface Message {
  id: string;
  sender: "user" | "bot";
  text: string;
  showWhatsApp?: boolean;
  ctaText?: string;
  whatsappMessage?: string;
}

interface ChatbotWidgetProps {
  whatsappNumber?: string;
}

export function ChatbotWidget({ whatsappNumber = "9824000053" }: ChatbotWidgetProps) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      sender: "bot",
      text: "Namaste! Welcome to CATWALL. We specialize in bespoke turnkey construction, architecture, and luxury interiors across Nepal. How can we help you today?",
    },
  ]);
  const [leadContext, setLeadContext] = useState<ProjectLeadContext>({});
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom of messages
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen]);

  // Hide in admin
  if (pathname && pathname.startsWith("/admin")) {
    return null;
  }

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    // Process through conversion engine
    const botResult = processChatbotMessage(
      trimmed,
      messages.map((m) => ({ sender: m.sender, text: m.text })),
      leadContext
    );

    setLeadContext(botResult.leadContext);

    setTimeout(() => {
      const botMsg: Message = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: botResult.reply,
        showWhatsApp: botResult.shouldOfferWhatsApp,
        ctaText: botResult.ctaText || "Continue on WhatsApp",
        whatsappMessage: botResult.whatsappMessage,
      };
      setMessages((prev) => [...prev, botMsg]);
    }, 400);
  };

  return (
    <aside aria-label="CATWALL Project Assistant" className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
      {/* Chat Window Panel */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="CATWALL Consultation Assistant"
          className="mb-4 w-[92vw] sm:w-[380px] h-[520px] max-h-[82vh] bg-background border border-border shadow-2xl flex flex-col font-mono text-xs overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-200"
        >
          {/* Header */}
          <div className="p-4 bg-surface border-b border-border flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="relative w-7 h-5 flex-shrink-0">
                <Image
                  src="/brand/cat-head-mark.png"
                  alt="CAT BOT"
                  fill
                  className="object-contain"
                />
              </div>
              <div>
                <div className="font-heading font-medium text-foreground tracking-wider text-sm uppercase">
                  CAT BOT &bull; Assistant
                </div>
                <div className="text-[11px] text-muted font-body">Construction &bull; Interiors &bull; Turnkey</div>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 text-muted hover:text-foreground border border-transparent hover:border-border transition-colors"
              aria-label="Close Assistant"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Conversation Area */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-background/50">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2.5 ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                {msg.sender === "bot" && (
                  <div className="relative w-6 h-6 rounded-none bg-surface border border-border flex items-center justify-center flex-shrink-0 mt-0.5 overflow-hidden p-0.5">
                    <Image
                      src="/brand/cat-head-mark.png"
                      alt="CAT BOT"
                      fill
                      className="object-contain"
                    />
                  </div>
                )}

                <div className="max-w-[82%] space-y-2">
                  <div
                    className={`p-3 text-[11px] leading-relaxed ${
                      msg.sender === "user"
                        ? "bg-foreground text-background"
                        : "bg-surface border border-border text-foreground"
                    }`}
                  >
                    {msg.text.split('\n').map((line, i) => (
                      <span key={i}>
                        {line}
                        {i < msg.text.split('\n').length - 1 && <br />}
                      </span>
                    ))}
                  </div>

                  {/* WhatsApp Conversion Button inside conversation */}
                  {msg.showWhatsApp && (
                    <div className="pt-1">
                      <a
                        href={buildWhatsAppLink(
                          whatsappNumber,
                          msg.whatsappMessage || "Hello CATWALL, I would like to discuss a project."
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#25D366] hover:bg-[#20ba59] text-white font-semibold text-[11px] shadow-sm transition-transform duration-150 hover:scale-[1.02] active:scale-95"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          className="w-4 h-4 flex-shrink-0"
                          aria-hidden="true"
                        >
                          <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.225 8.225 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.196 8.196 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24m4.52 11.66c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.25-.75-.67-1.26-1.5-1.41-1.75-.15-.25-.02-.39.11-.51.11-.11.25-.29.38-.44.12-.14.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1s.9 2.44 1.02 2.6c.13.17 1.77 2.7 4.29 3.79.6.26 1.07.41 1.44.53.6.19 1.15.16 1.58.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.07-.1-.23-.17-.48-.29" />
                        </svg>
                        <span>{msg.ctaText}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  )}
                </div>

                {msg.sender === "user" && (
                  <div className="w-6 h-6 rounded-none bg-foreground text-background flex items-center justify-center flex-shrink-0 mt-0.5">
                    <User className="w-3.5 h-3.5" />
                  </div>
                )}
              </div>
            ))}
            {messages.length === 1 && (
              <div className="flex flex-wrap gap-1.5 px-1 pt-2">
                {["I want to build a house", "Interior design", "Construction rates", "Renovation project"].map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => {
                      setInput(q);
                      // Auto-submit
                      const userMsg: Message = {
                        id: `user-${Date.now()}`,
                        sender: "user",
                        text: q,
                      };
                      setMessages((prev) => [...prev, userMsg]);
                      const botResult = processChatbotMessage(
                        q,
                        messages.map((m) => ({ sender: m.sender, text: m.text })),
                        leadContext
                      );
                      setLeadContext(botResult.leadContext);
                      setTimeout(() => {
                        setMessages((prev) => [
                          ...prev,
                          {
                            id: `bot-${Date.now()}`,
                            sender: "bot",
                            text: botResult.reply,
                            showWhatsApp: botResult.shouldOfferWhatsApp,
                            ctaText: botResult.ctaText || "Continue on WhatsApp",
                            whatsappMessage: botResult.whatsappMessage,
                          },
                        ]);
                      }, 400);
                    }}
                    className="px-2.5 py-1.5 bg-surface border border-border text-[10px] text-foreground font-body hover:border-foreground/40 transition-colors cursor-pointer"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Consultation Bar if context exists */}
          {leadContext.projectType && (
            <div className="px-4 py-2 bg-surface/80 border-t border-border flex items-center justify-between text-[10px] text-muted">
              <span className="truncate">
                {leadContext.projectType} {leadContext.location ? `in ${leadContext.location}` : ""}
              </span>
              <a
                href={buildWhatsAppLink(
                  whatsappNumber,
                  "Hello CATWALL, I would like to discuss my project."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-600 font-semibold hover:underline flex items-center gap-0.5"
              >
                Direct WhatsApp <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          )}

          {/* Input Form */}
          <form onSubmit={handleSend} className="p-3 bg-surface border-t border-border flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your project requirement..."
              className="flex-1 px-3 py-2 bg-background border border-border text-foreground text-xs focus:outline-none focus:border-foreground"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              className="px-3 py-2 bg-foreground text-background hover:opacity-90 transition-opacity disabled:opacity-40"
              aria-label="Send Message"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}

      {/* Launcher Button Pair (Chat Assistant & Direct WhatsApp) */}
      <div className="flex items-center gap-3">
        {/* Chat Assistant Toggle Button with Exact Cat Logo */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close Assistant" : "Open CAT BOT"}
          className="h-12 px-4 bg-foreground text-background border border-foreground font-mono text-xs uppercase tracking-wider flex items-center gap-2.5 shadow-xl hover:opacity-95 transition-transform hover:scale-105"
        >
          {isOpen ? (
            <>
              <X className="w-4 h-4" />
              <span>Close</span>
            </>
          ) : (
            <>
              <div className="relative w-6 h-4">
                <Image
                  src="/brand/cat-head-mark.png"
                  alt="CAT BOT"
                  fill
                  className="object-contain invert"
                />
              </div>
              <span className="font-semibold tracking-[0.15em]">CAT BOT</span>
            </>
          )}
        </button>

        {/* WhatsApp Direct Float */}
        <a
          href={buildWhatsAppLink(
            whatsappNumber,
            "Hello CATWALL, I am interested in your construction and interior services. I would like to discuss a project."
          )}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat directly on WhatsApp"
          className="w-12 h-12 bg-[#25D366] hover:bg-[#20ba59] text-white rounded-full flex items-center justify-center shadow-lg transition-transform hover:scale-105"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-6 h-6"
            aria-hidden="true"
          >
            <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.225 8.225 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.196 8.196 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24m4.52 11.66c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.25-.75-.67-1.26-1.5-1.41-1.75-.15-.25-.02-.39.11-.51.11-.11.25-.29.38-.44.12-.14.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1s.9 2.44 1.02 2.6c.13.17 1.77 2.7 4.29 3.79.6.26 1.07.41 1.44.53.6.19 1.15.16 1.58.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.07-.1-.23-.17-.48-.29" />
          </svg>
        </a>
      </div>
    </aside>
  );
}
