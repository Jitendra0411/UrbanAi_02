"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useRouter } from "next/navigation";
import { Shield, User, UserPlus, ArrowLeft } from "lucide-react";
import { api } from "@/lib/api";

type FormView = null | "admin" | "citizen-login" | "citizen-register";

export default function LandingPage() {
  const [activeView, setActiveView] = useState<FormView>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-olive-900">
      {/* Background Elements */}
      <div className="absolute inset-0 flex flex-col justify-center items-center pointer-events-none overflow-hidden -rotate-12 select-none opacity-[0.03]">
        <span className="text-[15vw] font-serif flex leading-[0.8] tracking-tighter text-gold-500 whitespace-nowrap">CIVICAI</span>
        <span className="text-[15vw] font-serif flex leading-[0.8] tracking-widest text-gold-500 ml-32 whitespace-nowrap">CORE</span>
      </div>

      <div className="absolute w-[600px] h-[600px] bg-warning/10 rounded-full blur-[100px] pointer-events-none" />
      
      {/* Stars */}
      <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} className="absolute top-1/4 left-1/4 text-gold-400 text-2xl drop-shadow-[0_0_10px_rgba(212,201,154,0.8)]">✦</motion.div>
      <motion.div animate={{ y: [0, 15, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }} className="absolute bottom-1/4 right-1/4 text-gold-400 text-3xl drop-shadow-[0_0_10px_rgba(212,201,154,0.8)]">✦</motion.div>

      <div className="relative z-10 w-full max-w-6xl p-6 md:p-12">
        <AnimatePresence mode="wait">
          {!activeView ? (
            <motion.div key="landing" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95, y: -20 }} transition={{ duration: 0.5 }} className="flex flex-col items-center">
              
              <div className="text-center mb-16">
                <h1 className="font-serif text-4xl md:text-6xl text-cream-100 flex flex-col leading-[1.2] mb-6">
                  CivicAI &mdash; <span className="text-gold-500 italic">Smart City Grievance Management</span>
                </h1>
                <p className="text-cream-200 uppercase tracking-widest text-xs max-w-2xl mx-auto py-2">
                  A premium cognitive platform for elevated civic engagement and resolution management.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl mx-auto">
                
                {/* Admin Card */}
                <Card className="p-8 flex flex-col items-center text-center group border border-gold-border hover:border-gold-500 transition-colors cursor-pointer bg-olive-900/80 backdrop-blur-md" onClick={() => setActiveView("admin")}>
                  <div className="w-16 h-16 rounded-full bg-olive-800 border border-gold-500 flex items-center justify-center mb-6 group-hover:bg-gold-500 group-hover:text-olive-900 text-gold-500 transition-colors shadow-[0_0_20px_rgba(201,184,130,0.1)]">
                    <Shield size={28} />
                  </div>
                  <h3 className="font-serif text-2xl text-cream-100 mb-2">ADMIN LOGIN</h3>
                  <p className="uppercase tracking-widest text-[9px] text-cream-200 font-bold mb-4">Municipal Administrator</p>
                  <p className="text-xs text-cream-200 mb-8 px-4 leading-relaxed opacity-70">Access admin dashboard, analytics and complaint management</p>
                  <Button variant="ghost" className="mt-auto w-full group-hover:bg-gold-500 group-hover:text-olive-900 border border-gold-border group-hover:border-gold-500 text-gold-500">Admin Login &rarr;</Button>
                </Card>

                {/* Citizen Login Card */}
                <Card className="p-8 flex flex-col items-center text-center group border border-gold-border hover:border-gold-500 transition-colors cursor-pointer bg-olive-900/80 backdrop-blur-md" onClick={() => setActiveView("citizen-login")}>
                  <div className="w-16 h-16 rounded-full bg-olive-800 border border-gold-500 flex items-center justify-center mb-6 group-hover:bg-gold-500 group-hover:text-olive-900 text-gold-500 transition-colors shadow-[0_0_20px_rgba(201,184,130,0.1)]">
                    <User size={28} />
                  </div>
                  <h3 className="font-serif text-2xl text-cream-100 mb-2">CITIZEN LOGIN</h3>
                  <p className="uppercase tracking-widest text-[9px] text-cream-200 font-bold mb-4">Registered Citizen</p>
                  <p className="text-xs text-cream-200 mb-8 px-4 leading-relaxed opacity-70">Track and manage your submitted complaints</p>
                  <Button variant="ghost" className="mt-auto w-full group-hover:bg-gold-500 group-hover:text-olive-900 border border-gold-border group-hover:border-gold-500 text-gold-500">Citizen Login &rarr;</Button>
                </Card>

                {/* Citizen Register Card */}
                <Card className="p-8 flex flex-col items-center text-center group border border-gold-border hover:border-gold-500 transition-colors cursor-pointer bg-olive-900/80 backdrop-blur-md" onClick={() => setActiveView("citizen-register")}>
                  <div className="w-16 h-16 rounded-full bg-olive-800 border border-gold-500 flex items-center justify-center mb-6 group-hover:bg-gold-500 group-hover:text-olive-900 text-gold-500 transition-colors shadow-[0_0_20px_rgba(201,184,130,0.1)]">
                    <UserPlus size={28} />
                  </div>
                  <h3 className="font-serif text-2xl text-cream-100 mb-2">CITIZEN SIGN UP</h3>
                  <p className="uppercase tracking-widest text-[9px] text-cream-200 font-bold mb-4">New Citizen</p>
                  <p className="text-xs text-cream-200 mb-8 px-4 leading-relaxed opacity-70">Register to report civic issues in your area</p>
                  <Button variant="ghost" className="mt-auto w-full group-hover:bg-gold-500 group-hover:text-olive-900 border border-gold-border group-hover:border-gold-500 text-gold-500">Register Now &rarr;</Button>
                </Card>

              </div>
            </motion.div>
          ) : (
            <motion.div key="formView" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.5 }} className="w-full max-w-xl mx-auto">
              <button 
                onClick={() => setActiveView(null)}
                className="flex items-center gap-2 uppercase tracking-widest text-[10px] font-bold text-cream-200 hover:text-gold-500 mb-8 transition-colors"
              >
                <ArrowLeft size={14} /> Back to Entry Selection
              </button>

              <Card className="p-8 pb-10 border border-gold-500 bg-olive-900/90 backdrop-blur-lg shadow-2xl">
                {activeView === "admin" && <AdminLoginForm />}
                {activeView === "citizen-login" && <CitizenLoginForm onSwitch={() => setActiveView("citizen-register")} />}
                {activeView === "citizen-register" && <CitizenRegisterForm onSwitch={() => setActiveView("citizen-login")} />}
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function AdminLoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await api.post("/api/v1/auth/admin/login", { email, password });
      document.cookie = `jwt=${res.token}; path=/;`;
      router.push("/admin");
    } catch (err: any) {
      setError(err.message || "Failed to authenticate");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex items-center gap-4 mb-8">
        <Shield className="text-gold-500" size={32} />
        <h2 className="font-serif text-3xl text-gold-500 italic">Admin Login</h2>
      </div>
      {error && <div className="bg-error/10 border border-error p-4 text-error text-sm uppercase tracking-widest font-bold">{error}</div>}
      <div className="space-y-2">
        <label className="uppercase tracking-widest text-[10px] text-cream-200 font-bold block">Administrator Email</label>
        <Input type="email" required value={email} onChange={e => setEmail(e.target.value)} />
      </div>
      <div className="space-y-2">
        <label className="uppercase tracking-widest text-[10px] text-cream-200 font-bold block">Password</label>
        <Input type="password" required value={password} onChange={e => setPassword(e.target.value)} />
      </div>
      <Button type="submit" className="w-full mt-4" disabled={loading}>{loading ? "Authenticating..." : "Access Command Center"}</Button>
    </form>
  );
}

function CitizenLoginForm({ onSwitch }: { onSwitch: () => void }) {
  const router = useRouter();
  const [method, setMethod] = useState<"email" | "phone">("email");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const body = method === "email" ? { email: identifier, password } : { phone: identifier, password };
      const res = await api.post("/api/v1/auth/login", body);
      document.cookie = `jwt=${res.token}; path=/;`;
      router.push("/dashboard");
    } catch (err: any) {
      setError(err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex items-center gap-4 mb-8">
        <User className="text-gold-500" size={32} />
        <h2 className="font-serif text-3xl text-gold-500 italic">Citizen Portal</h2>
      </div>
      
      {error && <div className="bg-error/10 border border-error p-4 text-error text-sm uppercase tracking-widest font-bold">{error}</div>}

      <div className="flex gap-8 border-b border-gold-border mb-6">
        <button type="button" onClick={() => {setMethod("email"); setIdentifier("");}} className={`uppercase tracking-widest text-[10px] font-bold pb-2 transition-colors relative ${method === "email" ? "text-gold-500" : "text-cream-200"}`}>
          Email
          {method === "email" && <span className="absolute bottom-0 left-0 w-full h-[1px] bg-gold-500" />}
        </button>
        <button type="button" onClick={() => {setMethod("phone"); setIdentifier("");}} className={`uppercase tracking-widest text-[10px] font-bold pb-2 transition-colors relative ${method === "phone" ? "text-gold-500" : "text-cream-200"}`}>
          Phone
          {method === "phone" && <span className="absolute bottom-0 left-0 w-full h-[1px] bg-gold-500" />}
        </button>
      </div>

      <div className="space-y-2">
        <label className="uppercase tracking-widest text-[10px] text-cream-200 font-bold block">{method === "email" ? "Email Address" : "Phone Number"}</label>
        <Input type={method === "email" ? "email" : "tel"} required value={identifier} onChange={e => setIdentifier(e.target.value)} />
      </div>
      <div className="space-y-2">
        <label className="uppercase tracking-widest text-[10px] text-cream-200 font-bold block">Password</label>
        <Input type="password" required value={password} onChange={e => setPassword(e.target.value)} />
      </div>
      <Button type="submit" className="w-full mt-4" disabled={loading}>{loading ? "Connecting..." : "Log In"}</Button>
      <div className="text-center mt-6">
        <button type="button" onClick={onSwitch} className="text-cream-200 hover:text-gold-500 text-[10px] uppercase tracking-widest font-bold transition-colors">
          Don't have an account? Register &rarr;
        </button>
      </div>
    </form>
  );
}

function CitizenRegisterForm({ onSwitch }: { onSwitch: () => void }) {
  const router = useRouter();
  const [formData, setFormData] = useState({ name: "", phone: "", email: "", aadhaar: "", password: "", confirmPassword: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const pwdScore = Math.min(100, (formData.password.length * 10) + (/[A-Z]/.test(formData.password) ? 20 : 0) + (/[0-9]/.test(formData.password) ? 20 : 0));
  const pwdColor = pwdScore < 40 ? "bg-error" : pwdScore < 80 ? "bg-warning" : "bg-success";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match"); return;
    }
    setLoading(true); setError("");
    try {
      const res = await api.post("/api/v1/auth/register", formData);
      document.cookie = `jwt=${res.token}; path=/;`;
      router.push("/dashboard");
    } catch (err: any) {
      setError(err.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="flex items-center gap-4 mb-4">
        <UserPlus className="text-gold-500" size={32} />
        <h2 className="font-serif text-3xl text-gold-500 italic">New Citizen</h2>
      </div>
      {error && <div className="bg-error/10 border border-error p-3 text-error text-xs uppercase tracking-widest font-bold">{error}</div>}
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className="uppercase tracking-widest text-[10px] text-cream-200 font-bold block">Full Name</label>
          <Input required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="h-9" />
        </div>
        <div className="space-y-1">
          <label className="uppercase tracking-widest text-[10px] text-cream-200 font-bold block">Phone Number</label>
          <Input type="tel" required value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="h-9" />
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className="uppercase tracking-widest text-[10px] text-cream-200 font-bold block">Email Address</label>
          <Input type="email" required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="h-9" />
        </div>
        <div className="space-y-1">
          <label className="uppercase tracking-widest text-[10px] text-cream-200 font-bold block">Aadhaar (Optional)</label>
          <Input value={formData.aadhaar} onChange={e => setFormData({...formData, aadhaar: e.target.value})} className="h-9" />
        </div>
      </div>

      <div className="space-y-1">
        <label className="uppercase tracking-widest text-[10px] text-cream-200 font-bold block">Password</label>
        <Input type="password" required value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} className="h-9" />
        {formData.password && (
          <div className="mt-1 h-1 w-full bg-olive-800 rounded overflow-hidden">
            <div className={`h-full ${pwdColor} transition-all duration-300`} style={{ width: `${pwdScore}%` }} />
          </div>
        )}
      </div>

      <div className="space-y-1">
        <label className="uppercase tracking-widest text-[10px] text-cream-200 font-bold block">Confirm Password</label>
        <Input type="password" required value={formData.confirmPassword} onChange={e => setFormData({...formData, confirmPassword: e.target.value})} className="h-9" />
      </div>

      <Button type="submit" className="w-full mt-2" disabled={loading}>{loading ? "Registering..." : "Create Account"}</Button>
      
      <div className="text-center mt-2">
        <button type="button" onClick={onSwitch} className="text-cream-200 hover:text-gold-500 text-[10px] uppercase tracking-widest font-bold transition-colors">
          Already have an account? Login &rarr;
        </button>
      </div>
    </form>
  );
}
