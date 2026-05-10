"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Chat, useChat } from "@ai-sdk/react";
import { DefaultChatTransport, type UIMessage } from "ai";
import { Send, User, Loader2, Maximize2, Minimize2 } from "lucide-react";
import ReactMarkdown from "react-markdown";

const sharedChats = new Map<string, Chat<UIMessage>>();

interface SocraticChatProps {
  taskContext: {
    question: string;
    options?: string[];
    subject: string;
  };
  conversationScopeId: string;
  userId?: string;
}

export default function SocraticChat({ taskContext, conversationScopeId, userId }: SocraticChatProps) {
  const transport = useMemo(
    () =>
      new DefaultChatTransport({
        api: "/api/chat",
        body: { taskContext },
      }),
    [taskContext.question, taskContext.subject, taskContext.options?.join("|")],
  );

  const chatUserId = userId ?? "guest";
  const storageKey = useMemo(
    () => `prizma:chat:${chatUserId}:${conversationScopeId}`,
    [chatUserId, conversationScopeId],
  );

  const chat = useMemo(() => {
    const existingChat = sharedChats.get(storageKey);
    if (existingChat) {
      return existingChat;
    }

    const created = new Chat<UIMessage>({
      id: storageKey,
      transport,
      messages: [],
    });

    sharedChats.set(storageKey, created);
    return created;
  }, [storageKey, transport]);

  const { messages, setMessages, sendMessage, status, error } = useChat({ chat });

  const [inputValue, setInputValue] = useState("");
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isSlowResponse, setIsSlowResponse] = useState(false);
  const isLoading = status === "submitted" || status === "streaming";
  const safeInput = inputValue;
  const initialAssistantMessage =
    "Merhaba! Ben PRIZMA asistanıyım. Genel sorularını da yanıtlayabilirim, istersen bu görev için adım adım destek de verebilirim.";
  const handleInputValueChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(event.target.value);
  };

  const getMessageText = (message: { parts?: unknown; content?: unknown; text?: unknown }) => {
    const readParts = (parts: unknown) => {
      if (!Array.isArray(parts)) return "";

      const textParts = parts
        .filter(
          (part): part is { type?: string; text?: string } =>
            typeof part === "object" && part !== null,
        )
        .filter((part) => part.type === "text" && typeof part.text === "string")
        .map((part) => part.text)
        .join("\n");

      return textParts;
    };

    if (typeof message.text === "string" && message.text.trim()) {
      return message.text;
    }

    if (typeof message.content === "string" && message.content.trim()) {
      return message.content;
    }

    const partsFromMessage = readParts(message.parts);
    if (partsFromMessage.trim()) {
      return partsFromMessage;
    }

    // Bazi tasiyicilarda content dizi/obje gelebilir.
    const partsFromContent = readParts(message.content);
    if (partsFromContent.trim()) {
      return partsFromContent;
    }

    return "";
  };

  const handleFormSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedInput = safeInput.trim();
    if (!trimmedInput || isLoading) {
      return;
    }

    setInputValue("");
    setIsSlowResponse(false);
    await sendMessage({ text: trimmedInput });
  };
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (!isLoading) {
      setIsSlowResponse(false);
      return;
    }

    const timer = window.setTimeout(() => {
      setIsSlowResponse(true);
    }, 25000);

    return () => window.clearTimeout(timer);
  }, [isLoading]);

  useEffect(() => {
    if (messages.length > 0) {
      return;
    }

    try {
      const raw = localStorage.getItem(storageKey);
      if (!raw) {
        return;
      }

      const parsed = JSON.parse(raw) as UIMessage[];
      if (Array.isArray(parsed) && parsed.length > 0) {
        setMessages(parsed);
      }
    } catch (persistError) {
      console.warn("Chat gecmisi yuklenemedi:", persistError);
    }
  }, [messages.length, storageKey, setMessages]);

  useEffect(() => {
    try {
      const trimmed = messages.slice(-30);
      localStorage.setItem(storageKey, JSON.stringify(trimmed));
    } catch (persistError) {
      console.warn("Chat gecmisi kaydedilemedi:", persistError);
    }
  }, [messages, storageKey]);

  useEffect(() => {
    if (!isFullscreen) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsFullscreen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isFullscreen]);

  const assistantAvatar = (
    <div className="flex-shrink-0 w-10 h-10 rounded-2xl bg-white border border-blue-100 p-1.5 shadow-sm">
      <img
        src="/prizma-ai-bot.png"
        alt="PRIZMA AI Bot"
        className="w-full h-full object-contain"
      />
    </div>
  );

  useEffect(() => {
    if (!isFullscreen) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isFullscreen]);

  return (
    <>
      {isFullscreen && <div className="fixed inset-0 z-40 bg-slate-900/20 backdrop-blur-[1px]" />}
      <div
        className={`flex flex-col bg-white border border-slate-100 shadow-[0_8px_30px_rgba(0,0,0,0.04)] overflow-hidden transition-all duration-200 ${
          isFullscreen
            ? "fixed inset-4 z-50 h-auto max-h-[calc(100vh-2rem)] rounded-3xl"
            : "h-[600px] rounded-[2rem]"
        }`}
      >
      {/* Header */}
      <div className="flex items-center gap-3 p-5 border-b border-slate-50 bg-slate-50/30">
        <div className="relative w-12 h-12 rounded-2xl bg-white border-2 border-blue-200 flex items-center justify-center shadow-lg shadow-blue-500/25 overflow-hidden p-1.5">
          <span className="absolute inset-0 rounded-2xl border border-blue-300/60 animate-ping" />
          <img
            src="/prizma-ai-bot.png"
            alt="PRIZMA AI Bot"
            className="relative w-full h-full object-contain"
          />
        </div>
        <div className="text-left">
          <h3 className="text-sm font-black text-slate-900 uppercase tracking-tight">Sokratik Rehber</h3>
          <p className="text-[10px] text-blue-600 font-bold tracking-widest uppercase">AI EĞİTİM ASİSTANI</p>
        </div>
        <button
          type="button"
          onClick={() => setIsFullscreen((prev) => !prev)}
          className="ml-auto p-2 rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-blue-600 hover:border-blue-200 transition-colors"
          aria-label={isFullscreen ? "Tam ekrandan çık" : "Tam ekran"}
          title={isFullscreen ? "Tam ekrandan çık (Esc)" : "Tam ekran"}
        >
          {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
        </button>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-white overflow-x-hidden">
        <div className="flex items-start gap-4">
          {assistantAvatar}
          <div className="max-w-[85%] rounded-[1.5rem] p-4 text-sm leading-relaxed text-left transition-all duration-300 bg-slate-50 border border-slate-100 text-slate-700 rounded-tl-none prose prose-sm prose-slate">
            <ReactMarkdown
              components={{
                p: ({ children }) => <p className="mb-2 last:mb-0 font-medium">{children}</p>,
                strong: ({ children }) => <span className="font-bold text-slate-900">{children}</span>,
              }}
            >
              {initialAssistantMessage}
            </ReactMarkdown>
          </div>
        </div>

        {messages.map((message) => (
          (() => {
            const messageText = getMessageText(message as { parts?: Array<{ type?: string; text?: string }>; content?: unknown });
            if (message.role === "assistant" && !messageText.trim()) {
              return null;
            }

            return (
          <div
            key={message.id}
            className={`flex items-start gap-4 ${
              message.role === "user" ? "flex-row-reverse" : ""
            }`}
          >
            {/* Avatar */}
            {message.role === "user" ? (
              <div className="flex-shrink-0 w-9 h-9 rounded-2xl flex items-center justify-center transition-all duration-300 bg-slate-900 text-white shadow-lg shadow-slate-900/10">
                <User className="w-5 h-5" />
              </div>
            ) : (
              assistantAvatar
            )}

            {/* Bubble */}
            <div
              className={`max-w-[85%] rounded-[1.5rem] p-4 text-sm leading-relaxed text-left transition-all duration-300 ${
                message.role === "user"
                  ? "bg-slate-900 text-white rounded-tr-none shadow-md"
                  : "bg-slate-50 border border-slate-100 text-slate-700 rounded-tl-none prose prose-sm prose-slate"
              }`}
            >
              {message.role === "user" ? (
                messageText
              ) : (
                <ReactMarkdown
                  components={{
                    p: ({ children }) => <p className="mb-2 last:mb-0 font-medium">{children}</p>,
                    strong: ({ children }) => <span className="font-bold text-slate-900">{children}</span>,
                  }}
                >
                  {messageText}
                </ReactMarkdown>
              )}
            </div>
          </div>
            );
          })()
        ))}
        
        {isLoading && (
          <div className="flex items-start gap-4">
            {assistantAvatar}
            <div className="bg-slate-50 border border-slate-100 p-4 rounded-[1.5rem] rounded-tl-none flex items-center gap-2">
              <Loader2 className="w-4 h-4 text-blue-600 animate-spin" />
              <span className="text-xs font-bold text-blue-600 animate-pulse uppercase tracking-wider">Düşünüyor...</span>
            </div>
          </div>
        )}
        
        {error && (
          <div className="p-4 bg-red-50 border border-red-100 rounded-2xl text-red-600 text-xs font-bold text-center">
            Bir hata oluştu. Lütfen tekrar deneyin.
          </div>
        )}
        {isSlowResponse && isLoading && (
          <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl text-amber-700 text-xs font-bold text-center">
            Model yanıt hazırlıyor, işlem devam ediyor...
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <form
        onSubmit={handleFormSubmit}
        className="p-5 border-t border-slate-100 bg-white"
      >
        <div className="relative flex items-center gap-3">
          <input
            value={safeInput}
            onChange={handleInputValueChange}
            placeholder="Mesajını yaz..."
            className="flex-1 px-6 py-4 bg-slate-50 border-2 border-transparent rounded-[1.5rem] text-sm font-medium text-slate-900 focus:outline-none focus:border-blue-500/30 focus:bg-white transition-all placeholder:text-slate-400 shadow-inner"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !safeInput.trim()}
            className="p-4 rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-500/20 disabled:bg-slate-100 disabled:text-slate-300 disabled:shadow-none hover:bg-blue-700 hover:-translate-y-0.5 transition-all outline-none"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </form>
      </div>
    </>
  );
}
