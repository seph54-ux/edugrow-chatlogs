"use client";

import { useParams } from "next/navigation";
import { useEffect, useState, useRef } from "react";
import { collection, query, orderBy, onSnapshot, Timestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { format } from "date-fns";
import { User, Bot, Clock, Hash, MessageSquare } from "lucide-react";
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
            <h2 className="text-sm md:text-xl font-headline font-bold text-foreground truncate max-w-[150px] sm:max-w-md">
              Session {conversationId}
            </h2>
            <div className="flex items-center gap-2 text-[10px] md:text-xs text-muted-foreground font-body">
              <Clock className="w-3 h-3 shrink-0" />
              <span className="truncate">{messages.length} messages logged</span>
            </div>
          </div>
        </div>
        <Badge variant="outline" className="bg-accent/10 text-primary border-primary/20 text-[10px] md:text-xs shrink-0 font-body">
          Audit Trail
        </Badge>
      </header>

      {/* Messages Area */}
      <ScrollArea className="flex-1 px-4 py-6 md:py-8 bg-slate-50/30">
        <div className="max-w-4xl mx-auto space-y-6 md:space-y-8 pb-10">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-muted-foreground/30">
              <MessageSquare className="w-16 h-16 mb-4 opacity-20" />
              <p className="text-sm font-body">No data captured for this session.</p>
            </div>
          ) : (
            messages.map((msg, index) => {
              const roleLower = msg.role?.toLowerCase() || "user";
              // Expanded role detection for consistency
              const isAssistant = roleLower === "assistant" || 
                                roleLower === "bot" || 
                                roleLower === "ai" || 
                                roleLower === "system" ||
                                roleLower === "model";
              
              const date = msg.createdAt ? msg.createdAt.toDate() : null;

              return (
                <div 
                  key={msg.id || index}
                  className={cn(
                    "group flex flex-col gap-1.5 md:gap-2 animate-in fade-in slide-in-from-bottom-2 duration-300",
                    isAssistant ? "items-start" : "items-end"
                  )}
                >
                  {/* Label / Meta */}
                  <div className={cn(
                    "flex items-center gap-2 mb-0.5 px-1",
                    isAssistant ? "flex-row" : "flex-row-reverse"
                  )}>
                    <div className={cn(
                      "p-1 rounded-md",
                      isAssistant ? "bg-foreground/10 text-foreground" : "bg-primary/10 text-primary"
                    )}>
                      {isAssistant ? <Bot className="w-3 h-3 md:w-4 h-4" /> : <User className="w-3 h-3 md:w-4 h-4" />}
                    </div>
                    <span className="text-[10px] md:text-xs font-headline font-bold uppercase tracking-wider text-muted-foreground/80">
                      {isAssistant ? "Edugrow AI" : "User"}
                    </span>
                    {date && (
                      <span className="hidden sm:inline text-[9px] md:text-[10px] text-muted-foreground/60 font-body">
                        {format(date, "MMM d, h:mm:ss a")}
                      </span>
                    )}
                  </div>
                  
                  {/* Bubble */}
                  <div className={cn(
                    "relative max-w-[90%] md:max-w-[85%] px-4 py-3 md:px-5 md:py-4 rounded-2xl shadow-md transition-all duration-200",
                    isAssistant 
                      ? "bg-foreground text-white rounded-tl-none border border-foreground/5" 
                      : "bg-primary text-white rounded-tr-none border border-primary/5"
                  )}>
                    <div className={cn(
                      "prose prose-xs md:prose-sm max-w-none break-words font-body prose-invert !text-white",
                    )}>
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>
                        {msg.content}
                      </ReactMarkdown>
                    </div>
                  </div>

                  {date && (
                    <span className="sm:hidden text-[9px] text-muted-foreground/60 px-1 font-body">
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
