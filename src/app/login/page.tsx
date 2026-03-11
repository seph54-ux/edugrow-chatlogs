
"use client";

import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Lock, User } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      toast({ title: "Authorized", description: "Access granted to log viewer." });
    } catch (error: any) {
      toast({ 
        variant: "destructive", 
        title: "Access Denied", 
        description: error?.message || "Invalid credentials. Please contact administration." 
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-6 bg-[#030512] bg-[radial-gradient(circle_at_top_right,rgba(8,167,239,0.1),transparent)]">
      <Card className="w-full max-w-md shadow-2xl border-white/5 bg-white/5 backdrop-blur-xl">
        <CardHeader className="space-y-4 text-center pb-8">
          <div className="flex justify-center mb-2">
            <div className="p-4 rounded-2xl bg-primary shadow-lg shadow-primary/30">
              <Lock className="w-8 h-8 text-white" />
            </div>
          </div>
          <div>
            <CardTitle className="text-3xl font-headline font-bold text-white tracking-tight">Edugrow ChatLogs</CardTitle>
            <CardDescription className="text-white/40 mt-2 font-body">
              Secure administrative access portal
            </CardDescription>
          </div>
        </CardHeader>
        <form onSubmit={handleLogin}>
          <CardContent className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-white/70 text-xs font-bold uppercase tracking-widest">Email Address</Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="admin@edugrow.com" 
                  required 
                  className="pl-10 bg-white/5 border-white/10 text-white placeholder:text-white/20 h-12 focus:ring-primary focus:border-primary"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="password" className="text-white/70 text-xs font-bold uppercase tracking-widest">Security Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                <Input 
                  id="password" 
                  type="password" 
                  required 
                  className="pl-10 bg-white/5 border-white/10 text-white h-12 focus:ring-primary focus:border-primary"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>
          </CardContent>
          <CardFooter className="pt-6 pb-8">
            <Button 
              type="submit" 
              className="w-full bg-primary hover:bg-primary/90 text-white font-bold h-12 rounded-xl transition-all shadow-lg shadow-primary/20" 
              disabled={isLoading}
            >
              {isLoading ? "Validating Access..." : "Secure Login"}
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
