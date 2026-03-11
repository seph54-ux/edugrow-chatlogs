
"use client";

import { SidebarProvider, Sidebar, SidebarContent, SidebarHeader, SidebarFooter, SidebarMenu, SidebarMenuItem, SidebarMenuButton } from "@/components/ui/sidebar";
import { LogOut, MessageSquare, ChevronRight, History } from "lucide-react";
import { signOut } from "firebase/auth";
import { auth, db } from "@/lib/firebase";
import { useRouter, useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { collection, query, orderBy, onSnapshot } from "firebase/firestore";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [conversations, setConversations] = useState<string[]>([]);
  const router = useRouter();
  const { conversationId } = useParams();

  useEffect(() => {
    // Listen to conversations collection
    const q = query(collection(db, "conversations"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const ids = snapshot.docs.map(doc => doc.id);
      setConversations(ids);
    });

    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    router.push("/login");
  };

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full bg-background">
        <Sidebar className="border-r border-border">
          <SidebarHeader className="p-6 border-b border-border bg-white/50 backdrop-blur-sm">
            <div className="flex items-center gap-2">
              <div className="bg-primary p-2 rounded-lg">
                <History className="w-5 h-5 text-white" />
              </div>
              <span className="font-headline font-bold text-primary text-lg">StreamLogs</span>
            </div>
          </SidebarHeader>
          <SidebarContent className="p-2">
            <div className="px-4 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Recent Sessions
            </div>
            <SidebarMenu>
              {conversations.length === 0 ? (
                <div className="px-4 py-8 text-center text-sm text-muted-foreground">
                  No conversations found
                </div>
              ) : (
                conversations.map((id) => (
                  <SidebarMenuItem key={id}>
                    <SidebarMenuButton asChild isActive={conversationId === id}>
                      <Link 
                        href={`/dashboard/${id}`}
                        className={cn(
                          "flex items-center justify-between w-full p-3 rounded-md transition-colors",
                          conversationId === id 
                            ? "bg-primary/10 text-primary font-medium" 
                            : "hover:bg-muted"
                        )}
                      >
                        <div className="flex items-center gap-2 truncate">
                          <MessageSquare className="w-4 h-4 shrink-0" />
                          <span className="truncate text-sm">{id}</span>
                        </div>
                        <ChevronRight className={cn("w-4 h-4 shrink-0 opacity-0 transition-opacity", conversationId === id && "opacity-100")} />
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))
              )}
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter className="p-4 border-t border-border">
            <button 
              onClick={handleLogout}
              className="flex items-center gap-2 w-full p-2 text-sm text-muted-foreground hover:text-destructive transition-colors rounded-md hover:bg-destructive/5"
            >
              <LogOut className="w-4 h-4" />
              <span>Log Out</span>
            </button>
          </SidebarFooter>
        </Sidebar>
        <main className="flex-1 overflow-hidden">
          {children}
        </main>
      </div>
    </SidebarProvider>
  );
}
