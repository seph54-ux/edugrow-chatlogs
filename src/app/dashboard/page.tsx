
import { History, MessageSquare } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center p-8 bg-background">
      <div className="p-6 rounded-full bg-primary/5 mb-6">
        <MessageSquare className="w-16 h-16 text-primary/40" />
      </div>
      <h1 className="text-3xl font-headline font-bold text-foreground mb-4">Welcome to ChatStream Viewer</h1>
      <p className="text-muted-foreground max-w-md mx-auto leading-relaxed">
        Select a conversation from the sidebar to view detailed message logs, roles, and timestamps.
      </p>
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl w-full">
        <div className="p-6 rounded-xl bg-white border border-border shadow-sm">
          <div className="p-2 w-fit rounded-lg bg-blue-50 text-blue-600 mb-4">
            <History className="w-5 h-5" />
          </div>
          <h3 className="font-semibold mb-1">Audit Logs</h3>
          <p className="text-xs text-muted-foreground">Full historical data retention for all chat sessions.</p>
        </div>
        <div className="p-6 rounded-xl bg-white border border-border shadow-sm">
          <div className="p-2 w-fit rounded-lg bg-cyan-50 text-cyan-600 mb-4">
            <MessageSquare className="w-5 h-5" />
          </div>
          <h3 className="font-semibold mb-1">Role Analysis</h3>
          <p className="text-xs text-muted-foreground">Clearly differentiated user and assistant responses.</p>
        </div>
        <div className="p-6 rounded-xl bg-white border border-border shadow-sm">
          <div className="p-2 w-fit rounded-lg bg-purple-50 text-purple-600 mb-4">
            <div className="w-5 h-5 flex items-center justify-center font-bold">@</div>
          </div>
          <h3 className="font-semibold mb-1">Secure</h3>
          <p className="text-xs text-muted-foreground">Role-based access to sensitive conversation data.</p>
        </div>
      </div>
    </div>
  );
}
