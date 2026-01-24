"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { LogIn, Mail, Lock, ArrowRight, Loader2, ShieldCheck } from "lucide-react";
import { toast } from "sonner";

export default function LoginPage() {
  const router = useRouter(); 
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.message);

      toast.success("Identity Verified", { 
        description: "Decrypting secure session... redirecting now.",
      });

      setTimeout(() => {
        router.push("/dashboard");
      }, 1500);

    } catch (error: any) {
      toast.error("Access Denied", { 
        description: error.message || "Invalid credentials provided." 
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#020617] p-4 font-sans selection:bg-blue-500/30 overflow-hidden">
     
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-600/10 blur-[120px] rounded-full" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.8 }}
        className="w-full max-w-md z-10"
      >
        <Card className="bg-slate-900/40 border-slate-800 backdrop-blur-2xl shadow-2xl text-white overflow-hidden">
          
          <div className="h-1 w-full bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-50" />
          
          <CardHeader className="text-center pb-2">
            <motion.div 
              initial={{ scale: 0 }} 
              animate={{ scale: 1 }} 
              transition={{ type: "spring", delay: 0.2 }}
              className="flex justify-center mb-4"
            >
               <div className="p-4 bg-blue-500/10 rounded-2xl border border-blue-500/20 shadow-[0_0_15px_rgba(59,130,246,0.2)]">
                <ShieldCheck className="w-8 h-8 text-blue-400" />
              </div>
            </motion.div>
            <CardTitle className="text-3xl font-bold tracking-tight bg-gradient-to-b from-white to-slate-400 bg-clip-text text-transparent">
              Welcome Back
            </CardTitle>
            <CardDescription className="text-slate-400 text-base">
              Identify yourself to access the Command Center.
            </CardDescription>
          </CardHeader>

          <form onSubmit={handleLogin}>
            <CardContent className="grid gap-5 pt-4">
             
              <div className="grid gap-2">
                <Label className="text-xs uppercase tracking-widest text-slate-500 ml-1">Universal Identifier</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                  <Input 
                    type="email" 
                    placeholder="pilot@mission.com"
                    value={email} 
                    onChange={(e) => setEmail(e.target.value)} 
                    required
                    className="pl-10 bg-slate-950/50 border-slate-800 focus:border-blue-500/50 focus:ring-blue-500/10 transition-all" 
                  />
                </div>
              </div>

              <div className="grid gap-2">
                <Label className="text-xs uppercase tracking-widest text-slate-500 ml-1">Access Key</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                  <Input 
                    type="password" 
                    value={password} 
                    onChange={(e) => setPassword(e.target.value)} 
                    required
                    className="pl-10 bg-slate-950/50 border-slate-800 focus:border-blue-500/50 focus:ring-blue-500/10 transition-all" 
                  />
                </div>
              </div>
            </CardContent>

            <CardFooter className="flex flex-col gap-4 pb-8">
              <Button 
                disabled={isLoading} 
                className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-6 rounded-xl transition-all shadow-[0_0_20px_rgba(37,99,235,0.2)] group"
              >
                <AnimatePresence mode="wait">
                  {isLoading ? (
                    <motion.div key="loader" className="flex items-center gap-2">
                      <Loader2 className="animate-spin h-5 w-5" />
                      Verifying...
                    </motion.div>
                  ) : (
                    <motion.div key="text" className="flex items-center gap-2">
                      Initialize Session
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </Button>
              <p className="text-sm text-slate-500">
                New to the mission?{" "}
                <span 
                  onClick={() => router.push("/register")}
                  className="text-blue-400 hover:text-blue-300 transition-colors cursor-pointer font-medium"
                >
                  Create credentials
                </span>
              </p>
            </CardFooter>
          </form>
        </Card>
      </motion.div>
    </div>
  );
}



