"use client";

import { History, MessageSquare } from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";

export default function DashboardPage() {
  return (
    <div className="flex flex-col h-full bg-background">
      {/* Mobile Top Bar */}
      <header className="md:hidden flex items-center p-4 border-b bg-white">
        <SidebarTrigger />
        <span className="ml-2 font-headline font-bold text-primary">Edugrow ChatLogs</span>
      </header>

      <div className="flex flex-col items-center justify-center flex-1 text-center p-6 md:p-8">
        <div className="p-4 md:p-6 rounded-full bg-primary/5 mb-6">
          <MessageSquare className="w-12 h-12 md:w-16 md:h-16 text-primary/40" />
        </div>
        <h1 className="text-2xl md:text-3xl font-headline font-bold text-foreground mb-4">Welcome to Edugrow ChatLogs</h1>
        <p className="text-sm md:text-base text-muted-foreground max-w-md mx-auto leading-relaxed">
          Select a conversation from the sidebar to view detailed message logs, roles, and timestamps.
        </p>
        
        <div className="mt-8 md:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 max-w-4xl w-full">
          <div className="p-5 md:p-6 rounded-xl bg-white border border-border shadow-sm text-left">
            <div className="p-2 w-fit rounded-lg bg-blue-50 text-blue-600 mb-4">
              <History className="w-5 h-5" />
            </div>
            <h3 className="font-semibold mb-1 text-sm md:text-base">Audit Logs</h3>
            <p className="text-xs text-muted-foreground">Full historical data retention for all chat sessions.</p>
          </div>
          <div className="p-5 md:p-6 rounded-xl bg-white border border-border shadow-sm text-left">
            <div className="p-2 w-fit rounded-lg bg-cyan-50 text-cyan-600 mb-4">
              <MessageSquare className="w-5 h-5" />
            </div>
            <h3 className="font-semibold mb-1 text-sm md:text-base">Role Analysis</h3>
            <p className="text-xs text-muted-foreground">Clearly differentiated user and assistant responses.</p>
          </div>
          <div className="p-5 md:p-6 rounded-xl bg-white border border-border shadow-sm text-left">
            <div className="p-2 w-fit rounded-lg bg-purple-50 text-purple-600 mb-4">
              <div className="w-5 h-5 flex items-center justify-center font-bold">@</div>
            </div>
            <h3 className="font-semibold mb-1 text-sm md:text-base">Secure</h3>
            <p className="text-xs text-muted-foreground">Role-based access to sensitive conversation data.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
