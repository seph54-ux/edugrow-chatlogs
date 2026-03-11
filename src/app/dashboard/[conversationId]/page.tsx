"use client";

import { useParams } from "next/navigation";
import { useEffect, useState, useRef } from "react";
import { collection, query, orderBy, onSnapshot, Timestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { format } from "date-fns";
import { User, Bot, Clock, Hash } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { SidebarTrigger } from "@/components/ui/sidebar";

interface Message {
  id: string;
  content: string;
  role: string;
  createdAt: Timestamp | null;
}

export default function ConversationPage() {
  const { conversationId } = useParams();
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!conversationId) return;

    setLoading(true);
    const messagesRef = collection(db, "conversations", conversationId as string, "messages");
    const q = query(messagesRef, orderBy("createdAt", "asc"));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const msgs = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Message[];
      setMessages(msgs);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [conversationId]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  if (loading) {
    return (
      <div className="flex flex-col h-full p-4 md:p-8 space-y-6">
        <div className="space-y-2">
          <Skeleton className="h-8 w-[200px] md:w-[250px]" />
          <Skeleton className="h-4 w-[150px] md:w-[200px]" />
        </div>
        <div className="space-y-4">
          <Skeleton className="h-20 w-full" />
          <Skeleton className="h-20 w-[80%] ml-auto" />
          <Skeleton className="h-20 w-full" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-background">
      {/* Header */}
      <header className="px-4 md:px-8 py-4 md:py-6 border-b border-border bg-white shadow-sm flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-2 md:gap-3 min-w-0">
          <SidebarTrigger className="md:hidden mr-1" />
          <div className="hidden sm:block p-2 rounded-lg bg-primary/10 text-primary shrink-0">
            <Hash className="w-4 h-4 md:w-5 h-5" />
          </div>
          <div className="min-w-0">
            <h2 className="text-sm md:text-xl font-headline font-bold text-primary truncate max-w-[150px] sm:max-w-md">
              Session {conversationId}
            </h2>
            <div className="flex items-center gap-2 text-[10px] md:text-xs text-muted-foreground">
              <Clock className="w-3 h-3 shrink-0" />
              <span className="truncate">{messages.length} messages</span>
            </div>
          </div>
        </div>
        <Badge variant="outline" className="bg-accent/10 text-accent-foreground border-accent/20 text-[10px] md:text-xs shrink-0">
          Live
        </Badge>
      </header>

      {/* Messages Area */}
      <ScrollArea className="flex-1 px-4 py-6 md:py-8">
        <div className="max-w-4xl mx-auto space-y-6 md:space-y-8">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
              <MessageSquareIcon className="w-12 h-12 mb-4 opacity-20" />
              <p className="text-sm">No messages in this session yet.</p>
            </div>
          ) : (
            messages.map((msg, index) => {
              const roleLower = msg.role?.toLowerCase();
              const isAssistant = roleLower === "assistant" || roleLower === "bot" || roleLower === "ai" || roleLower === "system";
              const date = msg.createdAt ? msg.createdAt.toDate() : null;

              return (
                <div 
                  key={msg.id || index}
                  className={cn(
                    "group flex flex-col gap-1.5 md:gap-2 animate-in fade-in slide-in-from-bottom-2 duration-300",
                    isAssistant ? "items-start" : "items-end"
                  )}
                >
                  <div className={cn(
                    "flex items-center gap-2 mb-0.5 px-1",
                    isAssistant ? "flex-row" : "flex-row-reverse"
                  )}>
                    <div className={cn(
                      "p-1 rounded-md",
                      isAssistant ? "bg-accent/20 text-accent-foreground" : "bg-primary/10 text-primary"
                    )}>
                      {isAssistant ? <Bot className="w-3 h-3 md:w-4 h-4" /> : <User className="w-3 h-3 md:w-4 h-4" />}
                    </div>
                    <span className="text-[10px] md:text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      {msg.role || (isAssistant ? "Assistant" : "User")}
                    </span>
                    {date && (
                      <span className="hidden sm:inline text-[9px] md:text-[10px] text-muted-foreground font-mono">
                        {format(date, "MMM d, h:mm:ss a")}
                      </span>
                    )}
                  </div>
                  
                  <div className={cn(
                    "relative max-w-[90%] md:max-w-[85%] px-4 py-3 md:px-5 md:py-4 rounded-2xl shadow-sm",
                    isAssistant 
                      ? "bg-white border border-border text-foreground rounded-tl-none" 
                      : "bg-primary text-primary-foreground rounded-tr-none"
                  )}>
                    <div className={cn(
                      "prose prose-xs md:prose-sm max-w-none break-words",
                      isAssistant ? "prose-neutral" : "prose-invert"
                    )}>
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>
                        {msg.content}
                      </ReactMarkdown>
                    </div>
                  </div>
                  {date && (
                    <span className="sm:hidden text-[9px] text-muted-foreground px-1">
                      {format(date, "h:mm a")}
                    </span>
                  )}
                </div>
              );
            })
          )}
          <div ref={scrollRef} className="h-4" />
        </div>
      </ScrollArea>
    </div>
  );
}

function MessageSquareIcon({ className }: { className?: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
    </svg>
  );
}