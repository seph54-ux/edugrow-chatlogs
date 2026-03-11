
"use client";

import { History, MessageSquare, ShieldCheck, Database } from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";

export default function DashboardPage() {
  return (
    <div className="flex flex-col h-full bg-background overflow-y-auto">
      {/* Mobile Top Bar */}
      <header className="md:hidden flex items-center p-4 border-b bg-white/80 backdrop-blur-md sticky top-0 z-20">
        <SidebarTrigger className="text-primary" />
        <span className="ml-3 font-headline font-bold text-foreground tracking-tight">Edugrow ChatLogs</span>
      </header>

      <div className="flex flex-col items-center justify-center flex-1 text-center p-8 md:p-12 max-w-5xl mx-auto">
        <div className="relative mb-8">
          <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full scale-150 animate-pulse" />
          <div className="relative p-6 md:p-8 rounded-3xl bg-white border border-border shadow-2xl shadow-primary/10">
            <Database className="w-14 h-14 md:w-20 md:h-20 text-primary" />
          </div>
        </div>
        
        <h1 className="text-3xl md:text-5xl font-headline font-bold text-foreground mb-6 tracking-tight leading-tight">
          Secure Log <span className="text-primary">Management</span>
        </h1>
        <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed font-body">
          Welcome to the centralized hub for Edugrow's chat interactions. Monitor, audit, and analyze AI-driven conversations in real-time.
        </p>
        
        <div className="mt-12 md:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
          <div className="group p-6 md:p-8 rounded-2xl bg-white border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 text-left">
            <div className="p-3 w-fit rounded-xl bg-primary/10 text-primary mb-6 group-hover:scale-110 transition-transform">
              <History className="w-6 h-6" />
            </div>
            <h3 className="font-headline font-bold text-lg mb-2">Audit History</h3>
            <p className="text-sm text-muted-foreground leading-relaxed font-body">Full historical retention with deep-trace capabilities for every user session.</p>
          </div>
          
          <div className="group p-6 md:p-8 rounded-2xl bg-white border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 text-left">
            <div className="p-3 w-fit rounded-xl bg-accent/10 text-primary mb-6 group-hover:scale-110 transition-transform">
              <MessageSquare className="w-6 h-6" />
            </div>
            <h3 className="font-headline font-bold text-lg mb-2">Role Analysis</h3>
            <p className="text-sm text-muted-foreground leading-relaxed font-body">Context-aware tracking of System, Assistant, and User responses.</p>
          </div>
          
          <div className="group p-6 md:p-8 rounded-2xl bg-white border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 text-left sm:col-span-2 lg:col-span-1">
            <div className="p-3 w-fit rounded-xl bg-slate-100 text-foreground mb-6 group-hover:scale-110 transition-transform">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-headline font-bold text-lg mb-2">Enterprise Security</h3>
            <p className="text-sm text-muted-foreground leading-relaxed font-body">Encrypted data access restricted to authorized personnel only.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
