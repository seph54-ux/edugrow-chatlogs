
"use client";

import { SidebarProvider, Sidebar, SidebarContent, SidebarHeader, SidebarFooter, SidebarMenu, SidebarMenuItem, SidebarMenuButton } from "@/components/ui/sidebar";
import { LogOut, MessageSquare, ChevronRight, History } from "lucide-react";
import { signOut } from "firebase/auth";
import { auth, db } from "@/lib/firebase";
import { useRouter, useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { collection, query, onSnapshot } from "firebase/firestore";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [conversations, setConversations] = useState<string[]>([]);
  const router = useRouter();
  const { conversationId } = useParams();

  useEffect(() => {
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
      <div className="flex h-screen w-full bg-background overflow-hidden">
        <Sidebar className="border-r border-sidebar-border bg-sidebar">
          <SidebarHeader className="p-6 border-b border-sidebar-border/30">
            <div className="flex items-center gap-2">
              <div className="bg-primary p-2 rounded-lg shadow-lg shadow-primary/20">
                <History className="w-5 h-5 text-white" />
              </div>
              <span className="font-headline font-bold text-white text-lg tracking-tight">Edugrow Logs</span>
            </div>
          </SidebarHeader>
          <SidebarContent className="p-2">
            <div className="px-4 py-3 text-[10px] font-bold text-sidebar-foreground/40 uppercase tracking-[0.2em]">
              Recent Sessions
            </div>
            <SidebarMenu>
              {conversations.length === 0 ? (
                <div className="px-4 py-8 text-center text-sm text-sidebar-foreground/40">
                  No logs found
                </div>
              ) : (
                conversations.map((id) => (
                  <SidebarMenuItem key={id}>
                    <SidebarMenuButton asChild isActive={conversationId === id}>
                      <Link 
                        href={`/dashboard/${id}`}
                        className={cn(
                          "flex items-center justify-between w-full p-3 rounded-lg transition-all duration-200",
                          conversationId === id 
                            ? "bg-sidebar-accent text-sidebar-accent-foreground ring-1 ring-primary/20" 
                            : "hover:bg-sidebar-accent/50 text-sidebar-foreground/70"
                        )}
                      >
                        <div className="flex items-center gap-3 truncate">
                          <MessageSquare className={cn("w-4 h-4 shrink-0", conversationId === id ? "text-primary" : "text-muted-foreground")} />
                          <span className="truncate text-sm font-medium tracking-tight">{id}</span>
                        </div>
                        <ChevronRight className={cn("w-3.5 h-3.5 shrink-0 transition-all", conversationId === id ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-1")} />
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))
              )}
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter className="p-4 border-t border-sidebar-border/30">
            <button 
              onClick={handleLogout}
              className="flex items-center gap-3 w-full p-2.5 text-sm text-sidebar-foreground/60 hover:text-white transition-colors rounded-lg hover:bg-white/5"
            >
              <LogOut className="w-4 h-4" />
              <span className="font-medium">Sign Out</span>
            </button>
          </SidebarFooter>
        </Sidebar>
        <main className="flex-1 overflow-hidden bg-background relative">
          {children}
        </main>
      </div>
    </SidebarProvider>
  );
}
