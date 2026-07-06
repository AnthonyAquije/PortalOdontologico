import { useState, useEffect } from "react";
import {
  LayoutDashboard, Calendar, FileText, Activity, Users, ClipboardList,
  Settings, LogOut, ChevronRight, Bell, Search, Menu, X, Plus,
  TrendingUp, Clock, CheckCircle, AlertCircle, User, Shield,
  BarChart2, PieChart, Eye, Edit2, Trash2, Download, Filter,
  Phone, Mail, MapPin, Star, ArrowRight, Heart, Zap, Award,
  ChevronDown, Check, XCircle, UserCheck, Stethoscope
} from "lucide-react";
import {
  AreaChart, Area, BarChart, Bar, PieChart as RechartsPie, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line
} from "recharts";

type Screen =
  | "landing" | "login"
  | "patient-dashboard" | "book-appointment" | "appointment-confirmation" | "clinical-history" | "treatments"
  | "patient-management" | "diagnosis"
  | "appointment-management"
  | "user-management"
  | "reports";

type UserRole = "patient" | "dentist" | "receptionist" | "admin";

interface AppUser {
  name: string;
  role: UserRole;
  email: string;
  avatar: string;
}

const DEMO_USERS: Record<string, AppUser> = {
  patient: { name: "María García López", role: "patient", email: "maria.garcia@email.com", avatar: "MG" },
  dentist: { name: "Dr. Carlos Mendoza", role: "dentist", email: "c.mendoza@dentacare.com", avatar: "CM" },
  receptionist: { name: "Ana Sofía Ruiz", role: "receptionist", email: "a.ruiz@dentacare.com", avatar: "AR" },
  admin: { name: "Roberto Jiménez", role: "admin", email: "r.jimenez@dentacare.com", avatar: "RJ" },
};

const SIDEBAR_MENUS: Record<UserRole, { label: string; screen: Screen; icon: React.ReactNode }[]> = {
  patient: [
    { label: "Dashboard", screen: "patient-dashboard", icon: <LayoutDashboard size={18} /> },
    { label: "Solicitar Cita", screen: "book-appointment", icon: <Calendar size={18} /> },
    { label: "Historial Clínico", screen: "clinical-history", icon: <FileText size={18} /> },
    { label: "Tratamientos", screen: "treatments", icon: <Activity size={18} /> },
  ],
  dentist: [
    { label: "Gestión de Pacientes", screen: "patient-management", icon: <Users size={18} /> },
    { label: "Registro de Diagnóstico", screen: "diagnosis", icon: <ClipboardList size={18} /> },
    { label: "Historial Clínico", screen: "clinical-history", icon: <FileText size={18} /> },
    { label: "Tratamientos", screen: "treatments", icon: <Activity size={18} /> },
  ],
  receptionist: [
    { label: "Gestión de Citas", screen: "appointment-management", icon: <Calendar size={18} /> },
    { label: "Pacientes", screen: "patient-management", icon: <Users size={18} /> },
  ],
  admin: [
    { label: "Reportes", screen: "reports", icon: <BarChart2 size={18} /> },
    { label: "Gestión de Usuarios", screen: "user-management", icon: <Shield size={18} /> },
    { label: "Gestión de Citas", screen: "appointment-management", icon: <Calendar size={18} /> },
    { label: "Pacientes", screen: "patient-management", icon: <Users size={18} /> },
    { label: "Tratamientos", screen: "treatments", icon: <Activity size={18} /> },
    { label: "Historial Clínico", screen: "clinical-history", icon: <FileText size={18} /> },
  ],
};

const ROLE_LABELS: Record<UserRole, string> = {
  patient: "Paciente",
  dentist: "Odontólogo",
  receptionist: "Recepcionista",
  admin: "Administrador",
};

// ─── Shared UI ────────────────────────────────────────────────────────────────

function Badge({ label, color }: { label: string; color: "blue" | "green" | "amber" | "red" | "gray" }) {
  const cls = {
    blue: "bg-blue-100 text-blue-700",
    green: "bg-teal-100 text-teal-700",
    amber: "bg-amber-100 text-amber-700",
    red: "bg-red-100 text-red-700",
    gray: "bg-slate-100 text-slate-600",
  }[color];
  return <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${cls}`}>{label}</span>;
}

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`bg-card rounded-xl border border-border shadow-sm ${className}`}>
      {children}
    </div>
  );
}

function MetricCard({ title, value, sub, icon, color }: { title: string; value: string; sub: string; icon: React.ReactNode; color: string }) {
  return (
    <Card className="p-5 flex items-start gap-4">
      <div className={`p-3 rounded-xl ${color}`}>{icon}</div>
      <div>
        <p className="text-sm text-muted-foreground font-medium">{title}</p>
        <p className="text-2xl font-bold text-foreground mt-0.5">{value}</p>
        <p className="text-xs text-muted-foreground mt-1">{sub}</p>
      </div>
    </Card>
  );
}

function Btn({ children, variant = "primary", size = "md", onClick, className = "", type = "button" }: {
  children: React.ReactNode; variant?: "primary" | "secondary" | "ghost" | "danger" | "teal";
  size?: "sm" | "md" | "lg"; onClick?: () => void; className?: string; type?: "button" | "submit";
}) {
  const base = "inline-flex items-center gap-2 font-medium rounded-full transition-all duration-150 cursor-pointer";
  const sizes = { sm: "px-3 py-1.5 text-sm", md: "px-5 py-2.5 text-sm", lg: "px-7 py-3.5 text-base" };
  const variants = {
    primary: "bg-[#1565C0] text-white hover:bg-[#0D47A1] shadow-sm",
    secondary: "bg-[#E3F2FD] text-[#1565C0] hover:bg-[#BBDEFB]",
    ghost: "text-muted-foreground hover:bg-muted",
    danger: "bg-red-50 text-red-600 hover:bg-red-100",
    teal: "bg-[#26A69A] text-white hover:bg-[#00897B] shadow-sm",
  };
  return (
    <button type={type} onClick={onClick} className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}>
      {children}
    </button>
  );
}

function Input({ label, type = "text", placeholder, value, onChange }: {
  label?: string; type?: string; placeholder?: string; value?: string; onChange?: (v: string) => void;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && <label className="text-sm font-medium text-foreground">{label}</label>}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={e => onChange?.(e.target.value)}
        className="w-full px-4 py-2.5 rounded-xl border border-border bg-input-background text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-[#64B5F6] transition"
      />
    </div>
  );
}

function Select({ label, options }: { label?: string; options: string[] }) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && <label className="text-sm font-medium text-foreground">{label}</label>}
      <div className="relative">
        <select className="w-full px-4 py-2.5 rounded-xl border border-border bg-input-background text-foreground text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-[#64B5F6] transition">
          {options.map(o => <option key={o}>{o}</option>)}
        </select>
        <ChevronDown size={16} className="absolute right-3 top-3 text-muted-foreground pointer-events-none" />
      </div>
    </div>
  );
}

function SectionHeader({ title, subtitle, action }: { title: string; subtitle?: string; action?: React.ReactNode }) {
  return (
    <div className="flex items-start justify-between mb-6">
      <div>
        <h2 className="text-xl font-bold text-foreground">{title}</h2>
        {subtitle && <p className="text-sm text-muted-foreground mt-0.5">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

// ─── Layout ───────────────────────────────────────────────────────────────────

function AppLayout({ user, screen, setScreen, onLogout, children }: {
  user: AppUser; screen: Screen; setScreen: (s: Screen) => void; onLogout: () => void; children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const menu = SIDEBAR_MENUS[user.role];

  return (
    <div className="flex h-screen bg-background overflow-hidden" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Sidebar */}
      <aside
        className={`flex flex-col transition-all duration-300 flex-shrink-0 ${sidebarOpen ? "w-64" : "w-16"}`}
        style={{ background: "#1565C0" }}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-5 py-5 border-b border-white/15">
          <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center flex-shrink-0">
            <Stethoscope size={16} className="text-white" />
          </div>
          {sidebarOpen && <span className="text-white font-bold text-lg tracking-tight">DentaCare</span>}
        </div>

        {/* User pill */}
        {sidebarOpen && (
          <div className="mx-4 mt-4 p-3 rounded-xl bg-white/10 flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-white/25 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
              {user.avatar}
            </div>
            <div className="min-w-0">
              <p className="text-white text-sm font-semibold truncate">{user.name}</p>
              <p className="text-blue-200 text-xs">{ROLE_LABELS[user.role]}</p>
            </div>
          </div>
        )}

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-1">
          {menu.map(item => {
            const active = screen === item.screen;
            return (
              <button
                key={item.screen}
                onClick={() => setScreen(item.screen)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${active ? "bg-white text-[#1565C0]" : "text-white/80 hover:bg-white/10 hover:text-white"}`}
              >
                {item.icon}
                {sidebarOpen && <span>{item.label}</span>}
              </button>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="px-3 pb-4 border-t border-white/15 pt-3">
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-white/70 hover:bg-white/10 hover:text-white transition-all cursor-pointer"
          >
            <LogOut size={18} />
            {sidebarOpen && <span>Cerrar Sesión</span>}
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <header className="bg-card border-b border-border px-6 py-3.5 flex items-center gap-4 flex-shrink-0">
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-muted-foreground hover:text-foreground transition cursor-pointer">
            <Menu size={20} />
          </button>
          <div className="flex-1 flex items-center gap-3 bg-input-background rounded-xl px-4 py-2 max-w-sm">
            <Search size={16} className="text-muted-foreground flex-shrink-0" />
            <input placeholder="Buscar..." className="bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none flex-1" />
          </div>
          <div className="ml-auto flex items-center gap-3">
            <button className="relative text-muted-foreground hover:text-foreground transition cursor-pointer">
              <Bell size={20} />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-white text-[10px] flex items-center justify-center font-bold">3</span>
            </button>
            <div className="w-8 h-8 rounded-full bg-[#1565C0] flex items-center justify-center text-white text-xs font-bold">{user.avatar}</div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-6 scrollbar-hide">
          {children}
        </main>
      </div>
    </div>
  );
}

// ─── 1. Landing Page ──────────────────────────────────────────────────────────

function LandingPage({ onLogin }: { onLogin: () => void }) {
  const features = [
    { icon: <Calendar size={24} />, title: "Citas Online", desc: "Agenda tu cita en minutos desde cualquier dispositivo." },
    { icon: <FileText size={24} />, title: "Historial Digital", desc: "Accede a tu historial clínico completo en cualquier momento." },
    { icon: <Activity size={24} />, title: "Seguimiento", desc: "Monitorea el progreso de tus tratamientos en tiempo real." },
    { icon: <Shield size={24} />, title: "Datos Seguros", desc: "Tu información está protegida con los más altos estándares." },
  ];

  const testimonials = [
    { name: "Laura Martínez", text: "Excelente servicio. Reservar una cita nunca fue tan fácil.", rating: 5 },
    { name: "José Hernández", text: "Me encanta poder ver mi historial y tratamientos desde casa.", rating: 5 },
    { name: "Patricia Soto", text: "La atención es de primera calidad. Muy profesionales.", rating: 5 },
  ];

  return (
    <div style={{ fontFamily: "'Inter', sans-serif" }} className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="border-b border-[#E2E8F0] bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#1565C0] flex items-center justify-center">
              <Stethoscope size={16} className="text-white" />
            </div>
            <span className="font-bold text-xl text-[#1565C0]">DentaCare</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-slate-600">
            <a href="#" className="hover:text-[#1565C0] transition">Servicios</a>
            <a href="#" className="hover:text-[#1565C0] transition">Nosotros</a>
            <a href="#" className="hover:text-[#1565C0] transition">Contacto</a>
          </div>
          <Btn onClick={onLogin}>Iniciar Sesión</Btn>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1565C0] to-[#0D47A1]" />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-64 h-64 rounded-full bg-white/20 blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-[#64B5F6]/30 blur-3xl" />
        </div>
        <div className="relative max-w-6xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-white/15 rounded-full px-4 py-1.5 text-white text-sm mb-6">
              <Zap size={14} />
              Portal Digital de Odontología
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-5">
              Tu sonrisa merece la mejor atención digital
            </h1>
            <p className="text-blue-100 text-lg mb-8 leading-relaxed">
              Gestiona tus citas, tratamientos e historial clínico desde un solo lugar. Moderno, seguro y pensado para ti.
            </p>
            <div className="flex flex-wrap gap-3">
              <Btn size="lg" onClick={onLogin} className="bg-white !text-[#1565C0] hover:bg-blue-50 shadow-lg">
                Acceder al Portal <ArrowRight size={18} />
              </Btn>
              <Btn size="lg" variant="ghost" className="!text-white border border-white/30 hover:!bg-white/10 rounded-full">
                Conocer más
              </Btn>
            </div>
            <div className="flex items-center gap-6 mt-10">
              {[["1,200+", "Pacientes"], ["15+", "Especialistas"], ["98%", "Satisfacción"]].map(([v, l]) => (
                <div key={l}>
                  <p className="text-2xl font-bold text-white">{v}</p>
                  <p className="text-blue-200 text-sm">{l}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="hidden md:flex justify-center">
            <div className="relative w-80 h-80">
              <img
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=480&h=480&fit=crop&auto=format"
                alt="Consultorio dental moderno"
                className="w-full h-full object-cover rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-4 -left-4 bg-white rounded-xl p-4 shadow-lg">
                <div className="flex items-center gap-2">
                  <CheckCircle size={18} className="text-[#26A69A]" />
                  <span className="text-sm font-semibold text-slate-700">Cita confirmada</span>
                </div>
                <p className="text-xs text-muted-foreground mt-0.5">Mañana, 10:00 AM — Dra. Ruiz</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-3">Todo lo que necesitas en un solo portal</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">Diseñado para facilitar la experiencia de pacientes y profesionales de la salud.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map(f => (
            <div key={f.title} className="p-6 rounded-2xl border border-[#E2E8F0] hover:border-[#64B5F6] hover:shadow-md transition-all group">
              <div className="w-12 h-12 rounded-xl bg-[#E3F2FD] text-[#1565C0] flex items-center justify-center mb-4 group-hover:bg-[#1565C0] group-hover:text-white transition-colors">
                {f.icon}
              </div>
              <h3 className="font-semibold text-foreground mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services strip */}
      <section className="bg-[#F8FAFC] border-y border-[#E2E8F0] py-16">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8">
          {[
            { img: "photo-1588776814546-1ffbb172d536", title: "Ortodoncia", desc: "Alineadores transparentes y brackets de última generación." },
            { img: "photo-1606811841689-23dfddce3e95", title: "Implantes", desc: "Restaura tu sonrisa con implantes de titanio certificados." },
            { img: "photo-1609840114035-3c981b782dfe", title: "Blanqueamiento", desc: "Tratamiento profesional para una sonrisa radiante." },
          ].map(s => (
            <div key={s.title} className="bg-white rounded-2xl overflow-hidden border border-[#E2E8F0] shadow-sm hover:shadow-md transition-shadow">
              <img src={`https://images.unsplash.com/${s.img}?w=400&h=220&fit=crop&auto=format`} alt={s.title} className="w-full h-48 object-cover" />
              <div className="p-5">
                <h3 className="font-bold text-foreground mb-1">{s.title}</h3>
                <p className="text-sm text-muted-foreground">{s.desc}</p>
                <button className="mt-3 text-[#1565C0] text-sm font-medium hover:underline flex items-center gap-1">Saber más <ChevronRight size={14} /></button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-center mb-10">Lo que dicen nuestros pacientes</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map(t => (
            <div key={t.name} className="p-6 rounded-2xl border border-[#E2E8F0] bg-white">
              <div className="flex mb-3">
                {Array.from({ length: t.rating }).map((_, i) => <Star key={i} size={16} className="text-amber-400 fill-amber-400" />)}
              </div>
              <p className="text-sm text-slate-600 italic mb-4">"{t.text}"</p>
              <p className="font-semibold text-sm text-foreground">{t.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-[#1565C0] to-[#26A69A] py-16">
        <div className="max-w-2xl mx-auto text-center px-6">
          <h2 className="text-3xl font-bold text-white mb-3">¿Listo para cuidar tu sonrisa?</h2>
          <p className="text-blue-100 mb-7">Únete a más de 1,200 pacientes que confían en DentaCare.</p>
          <Btn size="lg" onClick={onLogin} className="bg-white !text-[#1565C0] hover:bg-blue-50 shadow-lg">
            Ingresar al Portal <ArrowRight size={18} />
          </Btn>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1E293B] text-slate-400 py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Stethoscope size={18} className="text-[#64B5F6]" />
            <span className="text-white font-semibold">DentaCare</span>
          </div>
          <div className="flex gap-6 text-sm">
            <span className="flex items-center gap-1.5"><Phone size={14} /> +52 55 1234-5678</span>
            <span className="flex items-center gap-1.5"><Mail size={14} /> contacto@dentacare.com</span>
            <span className="flex items-center gap-1.5"><MapPin size={14} /> CDMX, México</span>
          </div>
          <p className="text-xs">© 2024 DentaCare. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  );
}

// ─── 2. Login ─────────────────────────────────────────────────────────────────

function LoginPage({ onLogin }: { onLogin: (role: UserRole) => void }) {
  const [selectedRole, setSelectedRole] = useState<UserRole>("patient");

  const roles: { role: UserRole; label: string; icon: React.ReactNode; color: string }[] = [
    { role: "patient", label: "Paciente", icon: <User size={18} />, color: "bg-blue-50 border-[#1565C0] text-[#1565C0]" },
    { role: "dentist", label: "Odontólogo", icon: <Stethoscope size={18} />, color: "bg-teal-50 border-[#26A69A] text-[#26A69A]" },
    { role: "receptionist", label: "Recepcionista", icon: <ClipboardList size={18} />, color: "bg-amber-50 border-amber-500 text-amber-600" },
    { role: "admin", label: "Administrador", icon: <Shield size={18} />, color: "bg-purple-50 border-purple-500 text-purple-600" },
  ];

  return (
    <div style={{ fontFamily: "'Inter', sans-serif" }} className="min-h-screen bg-[#F8FAFC] flex">
      {/* Left panel */}
      <div className="hidden lg:flex flex-col justify-between w-1/2 bg-gradient-to-br from-[#1565C0] to-[#0D47A1] p-12">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center">
            <Stethoscope size={18} className="text-white" />
          </div>
          <span className="text-white font-bold text-xl">DentaCare</span>
        </div>
        <div>
          <h2 className="text-4xl font-bold text-white leading-tight mb-4">
            Bienvenido al portal de gestión odontológica
          </h2>
          <p className="text-blue-200 text-lg">Accede a citas, historial clínico y tratamientos en un solo lugar.</p>
          <div className="mt-10 space-y-4">
            {["Gestión de citas en tiempo real", "Historial clínico digitalizado", "Seguimiento de tratamientos", "Reportes y estadísticas"].map(f => (
              <div key={f} className="flex items-center gap-3 text-blue-100">
                <CheckCircle size={18} className="text-[#64B5F6] flex-shrink-0" />
                <span className="text-sm">{f}</span>
              </div>
            ))}
          </div>
        </div>
        <img
          src="https://images.unsplash.com/photo-1588776814546-1ffbb172d536?w=480&h=300&fit=crop&auto=format"
          alt="Clínica dental"
          className="rounded-2xl opacity-40 w-full object-cover h-44"
        />
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-foreground">Iniciar Sesión</h1>
            <p className="text-muted-foreground text-sm mt-1">Selecciona tu rol y accede al portal</p>
          </div>

          {/* Role selector */}
          <div className="mb-6">
            <p className="text-sm font-medium text-foreground mb-3">Tipo de usuario</p>
            <div className="grid grid-cols-2 gap-3">
              {roles.map(r => (
                <button
                  key={r.role}
                  onClick={() => setSelectedRole(r.role)}
                  className={`flex items-center gap-2.5 p-3 rounded-xl border-2 text-sm font-medium transition-all cursor-pointer ${selectedRole === r.role ? r.color : "border-[#E2E8F0] bg-white text-muted-foreground hover:border-slate-300"}`}
                >
                  {r.icon} {r.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4 mb-6">
            <Input label="Correo electrónico" type="email" placeholder="usuario@email.com" value={DEMO_USERS[selectedRole].email} />
            <Input label="Contraseña" type="password" placeholder="••••••••" value="••••••••" />
          </div>

          <div className="flex items-center justify-between mb-6">
            <label className="flex items-center gap-2 text-sm text-muted-foreground cursor-pointer">
              <input type="checkbox" className="rounded" /> Recordarme
            </label>
            <a href="#" className="text-sm text-[#1565C0] hover:underline">¿Olvidaste tu contraseña?</a>
          </div>

          <Btn size="lg" className="w-full justify-center" onClick={() => onLogin(selectedRole)}>
            Ingresar al Portal <ArrowRight size={18} />
          </Btn>

          <p className="text-center text-sm text-muted-foreground mt-5">
            ¿No tienes cuenta? <a href="#" className="text-[#1565C0] font-medium hover:underline">Regístrate aquí</a>
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── 3. Patient Dashboard ─────────────────────────────────────────────────────

function PatientDashboard({ setScreen }: { setScreen: (s: Screen) => void }) {
  const appointments = [
    { date: "28 Jun 2024", time: "10:00 AM", doctor: "Dra. Patricia Ruiz", type: "Limpieza dental", status: "Confirmada" },
    { date: "15 Jul 2024", time: "11:30 AM", doctor: "Dr. Carlos Mendoza", type: "Revisión ortodoncia", status: "Pendiente" },
  ];

  const treatments = [
    { name: "Ortodoncia", progress: 65, next: "15 Jul 2024" },
    { name: "Blanqueamiento", progress: 100, next: "Completado" },
  ];

  const [dashboard, setDashboard] = useState({
  pacientes: 0,
  citas: 0,
  odontologos: 0,
  mensaje: "",
  });

  useEffect(() => {
    fetch("https://portal-odontologico-api.onrender.com/api/dashboard")
      .then((res) => res.json())
      .then((data) => setDashboard(data));
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Bienvenida, María</h1>
        <p className="text-muted-foreground text-sm mt-0.5">Lunes, 24 de junio de 2024</p>
      </div>

      {/* Metrics */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Pacientes Registrados"
          value={String(dashboard.pacientes)}
          sub="Datos desde PostgreSQL"
          icon={<Users size={20} className="text-[#1565C0]" />}
          color="bg-[#E3F2FD]"
        />

        <MetricCard
          title="Citas Registradas"
          value={String(dashboard.citas)}
          sub="Total de citas creadas"
          icon={<Calendar size={20} className="text-[#26A69A]" />}
          color="bg-teal-50"
        />

        <MetricCard
          title="Odontólogos"
          value={String(dashboard.odontologos)}
          sub="Profesionales registrados"
          icon={<Stethoscope size={20} className="text-purple-500" />}
          color="bg-purple-50"
        />

        <MetricCard
          title="Sistema"
          value="Activo"
          sub="Backend conectado"
          icon={<CheckCircle size={20} className="text-amber-500" />}
          color="bg-amber-50"
        />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Upcoming appointments */}
        <Card className="lg:col-span-2 p-5">
          <SectionHeader title="Próximas Citas" action={<Btn size="sm" onClick={() => setScreen("book-appointment")}><Plus size={14} /> Nueva Cita</Btn>} />
          <div className="space-y-3">
            {appointments.map((a, i) => (
              <div key={i} className="flex items-center gap-4 p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
                <div className="w-12 h-12 rounded-xl bg-[#E3F2FD] flex flex-col items-center justify-center flex-shrink-0">
                  <span className="text-xs font-bold text-[#1565C0]">{a.date.split(" ")[0]}</span>
                  <span className="text-[10px] text-[#64B5F6] uppercase">{a.date.split(" ")[1]}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm text-foreground">{a.type}</p>
                  <p className="text-xs text-muted-foreground">{a.doctor} · {a.time}</p>
                </div>
                <Badge label={a.status} color={a.status === "Confirmada" ? "green" : "amber"} />
              </div>
            ))}
          </div>
        </Card>

        {/* Treatment progress */}
        <Card className="p-5">
          <SectionHeader title="Mis Tratamientos" />
          <div className="space-y-5">
            {treatments.map((t, i) => (
              <div key={i}>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium text-foreground">{t.name}</p>
                  <span className="text-sm font-bold text-[#1565C0]">{t.progress}%</span>
                </div>
                <div className="h-2 bg-[#E3F2FD] rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${t.progress}%`, background: t.progress === 100 ? "#26A69A" : "#1565C0" }}
                  />
                </div>
                <p className="text-xs text-muted-foreground mt-1.5">{t.next === "Completado" ? "✓ Completado" : `Próx. sesión: ${t.next}`}</p>
              </div>
            ))}
          </div>
          <Btn variant="secondary" size="sm" className="mt-4 w-full justify-center" onClick={() => setScreen("treatments")}>
            Ver todos
          </Btn>
        </Card>
      </div>

      {/* Dental chart placeholder */}
      <Card className="p-5">
        <SectionHeader title="Estado Dental" subtitle="Mapa visual de tu salud bucal" />
        <div className="flex items-center justify-center py-10 bg-[#F8FAFC] rounded-xl border border-dashed border-[#E2E8F0]">
          <div className="text-center">
            <Heart size={40} className="text-[#64B5F6] mx-auto mb-3" />
            <p className="text-sm font-medium text-foreground">Odontograma Digital</p>
            <p className="text-xs text-muted-foreground mt-1">Última actualización: 15 Jun 2024 · 28 piezas evaluadas</p>
          </div>
        </div>
      </Card>
    </div>
  );
}

// ─── 4. Book Appointment ──────────────────────────────────────────────────────

function BookAppointment({ setScreen }: { setScreen: (s: Screen) => void }) {
  const [step, setStep] = useState(1);
  const [selected, setSelected] = useState({ specialty: "", doctor: "", date: "", time: "" });

  const specialties = ["Limpieza y profilaxis", "Ortodoncia", "Implantes", "Blanqueamiento", "Endodoncia", "Cirugía oral"];
  const doctors = ["Dra. Patricia Ruiz", "Dr. Carlos Mendoza", "Dra. Elena Vargas", "Dr. Miguel Torres"];
  const times = ["09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "02:00 PM", "02:30 PM", "03:00 PM", "04:00 PM"];
  const dates = ["Lun 24 Jun", "Mar 25 Jun", "Mié 26 Jun", "Jue 27 Jun", "Vie 28 Jun", "Lun 01 Jul", "Mar 02 Jul"];

  const steps = ["Especialidad", "Doctor", "Fecha y hora", "Confirmar"];

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <SectionHeader title="Solicitar Cita" subtitle="Completa los pasos para agendar tu consulta" />

      {/* Stepper */}
      <div className="flex items-center gap-0">
        {steps.map((s, i) => (
          <div key={s} className="flex items-center flex-1">
            <div className="flex flex-col items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${i + 1 < step ? "bg-[#26A69A] text-white" : i + 1 === step ? "bg-[#1565C0] text-white" : "bg-[#E2E8F0] text-muted-foreground"}`}>
                {i + 1 < step ? <Check size={14} /> : i + 1}
              </div>
              <span className={`text-xs mt-1 font-medium ${i + 1 === step ? "text-[#1565C0]" : "text-muted-foreground"}`}>{s}</span>
            </div>
            {i < steps.length - 1 && <div className={`flex-1 h-0.5 mb-4 ${i + 1 < step ? "bg-[#26A69A]" : "bg-[#E2E8F0]"}`} />}
          </div>
        ))}
      </div>

      <Card className="p-6">
        {step === 1 && (
          <div>
            <h3 className="font-semibold text-foreground mb-4">¿Qué tipo de consulta necesitas?</h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {specialties.map(s => (
                <button
                  key={s}
                  onClick={() => setSelected({ ...selected, specialty: s })}
                  className={`p-4 rounded-xl border-2 text-left text-sm font-medium transition-all cursor-pointer ${selected.specialty === s ? "border-[#1565C0] bg-[#E3F2FD] text-[#1565C0]" : "border-[#E2E8F0] text-foreground hover:border-[#64B5F6]"}`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h3 className="font-semibold text-foreground mb-4">Selecciona tu odontólogo</h3>
            <div className="space-y-3">
              {doctors.map(d => (
                <button
                  key={d}
                  onClick={() => setSelected({ ...selected, doctor: d })}
                  className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 text-left transition-all cursor-pointer ${selected.doctor === d ? "border-[#1565C0] bg-[#E3F2FD]" : "border-[#E2E8F0] hover:border-[#64B5F6]"}`}
                >
                  <div className="w-10 h-10 rounded-full bg-[#1565C0] text-white text-sm font-bold flex items-center justify-center flex-shrink-0">
                    {d.split(" ").map(n => n[0]).join("").slice(0, 2)}
                  </div>
                  <div>
                    <p className="font-medium text-sm text-foreground">{d}</p>
                    <p className="text-xs text-muted-foreground">Ortodoncia · 12 años de exp.</p>
                  </div>
                  {selected.doctor === d && <Check size={18} className="text-[#1565C0] ml-auto" />}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-5">
            <div>
              <h3 className="font-semibold text-foreground mb-3">Selecciona la fecha</h3>
              <div className="flex gap-2 flex-wrap">
                {dates.map(d => (
                  <button
                    key={d}
                    onClick={() => setSelected({ ...selected, date: d })}
                    className={`px-4 py-2.5 rounded-xl border-2 text-sm font-medium transition-all cursor-pointer ${selected.date === d ? "border-[#1565C0] bg-[#E3F2FD] text-[#1565C0]" : "border-[#E2E8F0] hover:border-[#64B5F6]"}`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-3">Selecciona el horario</h3>
              <div className="grid grid-cols-3 gap-2">
                {times.map(t => (
                  <button
                    key={t}
                    onClick={() => setSelected({ ...selected, time: t })}
                    className={`py-2.5 rounded-xl border-2 text-sm font-medium transition-all cursor-pointer ${selected.time === t ? "border-[#1565C0] bg-[#E3F2FD] text-[#1565C0]" : "border-[#E2E8F0] hover:border-[#64B5F6]"}`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 4 && (
          <div>
            <h3 className="font-semibold text-foreground mb-4">Confirma tu cita</h3>
            <div className="space-y-3 bg-[#F8FAFC] rounded-xl p-5 border border-[#E2E8F0]">
              {[
                ["Especialidad", selected.specialty || "Limpieza y profilaxis"],
                ["Doctor", selected.doctor || "Dra. Patricia Ruiz"],
                ["Fecha", selected.date || "Lun 24 Jun"],
                ["Hora", selected.time || "10:00 AM"],
              ].map(([k, v]) => (
                <div key={k} className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">{k}</span>
                  <span className="text-sm font-semibold text-foreground">{v}</span>
                </div>
              ))}
            </div>
            <div className="mt-4">
              <Input label="Motivo de la consulta (opcional)" placeholder="Describe brevemente tu situación..." />
            </div>
          </div>
        )}

        <div className="flex justify-between mt-6">
          {step > 1 ? (
            <Btn variant="secondary" onClick={() => setStep(step - 1)}>Anterior</Btn>
          ) : <div />}
          {step < 4 ? (
            <Btn onClick={() => setStep(step + 1)}>Continuar <ChevronRight size={16} /></Btn>
          ) : (
            <Btn variant="teal" onClick={() => setScreen("appointment-confirmation")}>
              <Check size={16} /> Confirmar Cita
            </Btn>
          )}
        </div>
      </Card>
    </div>
  );
}

// ─── 5. Appointment Confirmation ──────────────────────────────────────────────

function AppointmentConfirmation({ setScreen }: { setScreen: (s: Screen) => void }) {
  return (
    <div className="max-w-lg mx-auto flex flex-col items-center text-center py-10">
      <div className="w-20 h-20 rounded-full bg-teal-50 flex items-center justify-center mb-6">
        <CheckCircle size={40} className="text-[#26A69A]" />
      </div>
      <h1 className="text-2xl font-bold text-foreground mb-2">¡Cita Confirmada!</h1>
      <p className="text-muted-foreground mb-8">Tu cita ha sido registrada exitosamente. Recibirás un recordatorio 24 horas antes.</p>

      <Card className="w-full p-6 text-left mb-6">
        <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2"><Calendar size={18} className="text-[#1565C0]" /> Detalles de tu cita</h3>
        <div className="space-y-3">
          {[
            ["Folio", "#DC-2024-0847"],
            ["Especialidad", "Limpieza dental"],
            ["Doctor", "Dra. Patricia Ruiz"],
            ["Fecha", "Lunes, 24 de junio de 2024"],
            ["Hora", "10:00 AM"],
            ["Lugar", "Consultorio 3 — Piso 2"],
            ["Estado", "Confirmada"],
          ].map(([k, v]) => (
            <div key={k} className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">{k}</span>
              <span className={`text-sm font-semibold ${k === "Estado" ? "text-[#26A69A]" : "text-foreground"}`}>{v}</span>
            </div>
          ))}
        </div>
      </Card>

      <Card className="w-full p-5 mb-6 bg-blue-50 border-[#64B5F6]">
        <h4 className="font-semibold text-[#1565C0] text-sm mb-2">Indicaciones previas</h4>
        <ul className="text-sm text-slate-600 space-y-1.5 text-left list-disc list-inside">
          <li>Llega 10 minutos antes de tu cita</li>
          <li>Trae tu identificación oficial</li>
          <li>Evita comer 1 hora antes de la limpieza</li>
          <li>Usa cubrebocas al ingresar al consultorio</li>
        </ul>
      </Card>

      <div className="flex flex-wrap gap-3 justify-center">
        <Btn variant="secondary"><Download size={16} /> Descargar comprobante</Btn>
        <Btn onClick={() => setScreen("patient-dashboard")}>Ir al Dashboard</Btn>
      </div>
    </div>
  );
}

// ─── 6. Clinical History ──────────────────────────────────────────────────────

function ClinicalHistory() {
  const [historial, setHistorial] = useState<any[]>([]);
  const [editandoId, setEditandoId] = useState<number | null>(null);
  const [pacientes, setPacientes] = useState<any[]>([]);
  const [odontologos, setOdontologos] = useState<any[]>([]);

  const [form, setForm] = useState({
    paciente: "",
    odontologo: "",
    fecha: "",
    diagnostico: "",
    tratamiento: "",
    observaciones: "",
  });

  const cargarHistorial = async () => {
  const historialRes = await fetch("https://portal-odontologico-api.onrender.com/api/historial");
  const pacientesRes = await fetch("https://portal-odontologico-api.onrender.com/api/pacientes");
  const odontologosRes = await fetch("https://portal-odontologico-api.onrender.com/api/odontologos");

  setHistorial(await historialRes.json());
  setPacientes(await pacientesRes.json());
  setOdontologos(await odontologosRes.json());
  };

  const guardarHistorial = async () => {
    const url = editandoId
      ? `https://portal-odontologico-api.onrender.com/api/historial/${editandoId}`
      : "https://portal-odontologico-api.onrender.com/api/historial";

    await fetch(url, {
      method: editandoId ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    setForm({
      paciente: "",
      odontologo: "",
      fecha: "",
      diagnostico: "",
      tratamiento: "",
      observaciones: "",
    });

    setEditandoId(null);
    cargarHistorial();
  };

  const editarHistorial = (h: any) => {
    setEditandoId(h.id);
    setForm({
      paciente: h.paciente,
      odontologo: h.odontologo,
      fecha: h.fecha,
      diagnostico: h.diagnostico,
      tratamiento: h.tratamiento,
      observaciones: h.observaciones,
    });
  };

  const eliminarHistorial = async (id: number) => {
    await fetch(`https://portal-odontologico-api.onrender.com/api/historial/${id}`, {
      method: "DELETE",
    });
    cargarHistorial();
  };

  useEffect(() => {
    cargarHistorial();
  }, []);

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Historial Clínico"
        subtitle="Registro clínico de diagnósticos, tratamientos y observaciones"
      />

      <Card className="p-5">
        <h3 className="font-semibold mb-4">
          {editandoId ? "Editar Registro Clínico" : "Nuevo Registro Clínico"}
        </h3>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <div className="flex flex-col gap-1.5">
  <label className="text-sm font-medium text-foreground">Paciente</label>
  <select
    value={form.paciente}
    onChange={(e) => setForm({ ...form, paciente: e.target.value })}
    className="w-full px-4 py-2.5 rounded-xl border border-border bg-input-background text-sm"
  >
    <option value="">Seleccione paciente</option>
    {pacientes.map((p) => (
      <option key={p.id} value={`${p.nombres} ${p.apellidos}`}>
        {p.nombres} {p.apellidos}
      </option>
    ))}
  </select>
</div>

<div className="flex flex-col gap-1.5">
  <label className="text-sm font-medium text-foreground">Odontólogo</label>
  <select
    value={form.odontologo}
    onChange={(e) => setForm({ ...form, odontologo: e.target.value })}
    className="w-full px-4 py-2.5 rounded-xl border border-border bg-input-background text-sm"
  >
     <option value="">Seleccione odontólogo</option>
    {odontologos.map((o) => (
      <option key={o.id} value={`${o.nombres} ${o.apellidos}`}>
        {o.nombres} {o.apellidos} - {o.especialidad}
      </option>
      ))}
    </select>
  </div>
          <Input label="Fecha" type="date" value={form.fecha} onChange={(v) => setForm({ ...form, fecha: v })} />
          <Input label="Diagnóstico" value={form.diagnostico} onChange={(v) => setForm({ ...form, diagnostico: v })} />
          <Input label="Tratamiento" value={form.tratamiento} onChange={(v) => setForm({ ...form, tratamiento: v })} />
          <Input label="Observaciones" value={form.observaciones} onChange={(v) => setForm({ ...form, observaciones: v })} />
        </div>

        <div className="mt-4">
          <Btn onClick={guardarHistorial}>
            {editandoId ? "Actualizar Registro" : "Guardar Registro"}
          </Btn>
        </div>
      </Card>

      <div className="space-y-4">
        {historial.map((h) => (
          <Card key={h.id} className="p-5">
            <div className="flex justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Badge label={h.fecha} color="blue" />
                  <Badge label={h.tratamiento} color="green" />
                </div>

                <h3 className="font-semibold text-foreground">{h.paciente}</h3>
                <p className="text-sm text-muted-foreground">Odontólogo: {h.odontologo}</p>
                <p className="text-sm mt-2"><strong>Diagnóstico:</strong> {h.diagnostico}</p>
                <p className="text-sm"><strong>Tratamiento:</strong> {h.tratamiento}</p>
                <p className="text-sm text-muted-foreground mt-1">{h.observaciones}</p>
              </div>

              <div className="flex gap-1">
                <button onClick={() => editarHistorial(h)} className="p-1.5 text-[#1565C0]">
                  <Edit2 size={15} />
                </button>
                <button onClick={() => eliminarHistorial(h.id)} className="p-1.5 text-red-500">
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

// ─── 7. Treatments ────────────────────────────────────────────────────────────

function Treatments() {
  const [tratamientos, setTratamientos] = useState<any[]>([]);
  const [pacientes, setPacientes] = useState<any[]>([]);
  const [odontologos, setOdontologos] = useState<any[]>([]);
  const [editandoId, setEditandoId] = useState<number | null>(null);

  const [form, setForm] = useState({
    paciente: "",
    odontologo: "",
    tipo: "",
    fechaInicio: "",
    fechaFin: "",
    estado: "En curso",
    observaciones: "",
  });

  const tiposTratamiento = [
    "Limpieza dental",
    "Ortodoncia",
    "Endodoncia",
    "Implante dental",
    "Blanqueamiento",
    "Extracción",
    "Prótesis dental",
    "Restauración",
    "Periodoncia",
  ];

  const cargarDatos = async () => {
    const tratamientosRes = await fetch("https://portal-odontologico-api.onrender.com/api/tratamientos");
    const pacientesRes = await fetch("https://portal-odontologico-api.onrender.com/api/pacientes");
    const odontologosRes = await fetch("https://portal-odontologico-api.onrender.com/api/odontologos");

    setTratamientos(await tratamientosRes.json());
    setPacientes(await pacientesRes.json());
    setOdontologos(await odontologosRes.json());
  };

  const guardarTratamiento = async () => {
    const url = editandoId
      ? `https://portal-odontologico-api.onrender.com/api/tratamientos/${editandoId}`
      : "https://portal-odontologico-api.onrender.com/api/tratamientos";

    await fetch(url, {
      method: editandoId ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    setForm({
      paciente: "",
      odontologo: "",
      tipo: "",
      fechaInicio: "",
      fechaFin: "",
      estado: "En curso",
      observaciones: "",
    });

    setEditandoId(null);
    cargarDatos();
  };

  const editarTratamiento = (t: any) => {
    setEditandoId(t.id);
    setForm({
      paciente: t.paciente,
      odontologo: t.odontologo,
      tipo: t.tipo,
      fechaInicio: t.fechaInicio,
      fechaFin: t.fechaFin,
      estado: t.estado,
      observaciones: t.observaciones,
    });
  };

  const eliminarTratamiento = async (id: number) => {
    await fetch(`https://portal-odontologico-api.onrender.com/api/tratamientos/${id}`, {
      method: "DELETE",
    });
    cargarDatos();
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Tratamientos"
        subtitle="Registro y seguimiento de tratamientos odontológicos"
      />

      <Card className="p-5">
        <h3 className="font-semibold mb-4">
          {editandoId ? "Editar Tratamiento" : "Registrar Tratamiento"}
        </h3>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-foreground">Paciente</label>
            <select
              value={form.paciente}
              onChange={(e) => setForm({ ...form, paciente: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-border bg-input-background text-sm"
            >
              <option value="">Seleccione paciente</option>
              {pacientes.map((p) => (
                <option key={p.id} value={`${p.nombres} ${p.apellidos}`}>
                  {p.nombres} {p.apellidos}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-foreground">Odontólogo</label>
            <select
              value={form.odontologo}
              onChange={(e) => setForm({ ...form, odontologo: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-border bg-input-background text-sm"
            >
              <option value="">Seleccione odontólogo</option>
              {odontologos.map((o) => (
                <option key={o.id} value={`${o.nombres} ${o.apellidos}`}>
                  {o.nombres} {o.apellidos} - {o.especialidad}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-foreground">Tipo</label>
            <select
              value={form.tipo}
              onChange={(e) => setForm({ ...form, tipo: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-border bg-input-background text-sm"
            >
              <option value="">Seleccione tratamiento</option>
              {tiposTratamiento.map((tipo) => (
                <option key={tipo}>{tipo}</option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-foreground">Estado</label>
            <select
              value={form.estado}
              onChange={(e) => setForm({ ...form, estado: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-border bg-input-background text-sm"
            >
              <option>En curso</option>
              <option>Completado</option>
              <option>Pendiente</option>
              <option>Cancelado</option>
            </select>
          </div>

          <Input label="Fecha inicio" type="date" value={form.fechaInicio} onChange={(v) => setForm({ ...form, fechaInicio: v })} />
          <Input label="Fecha fin" type="date" value={form.fechaFin} onChange={(v) => setForm({ ...form, fechaFin: v })} />
          <Input label="Observaciones" value={form.observaciones} onChange={(v) => setForm({ ...form, observaciones: v })} />
        </div>

        <div className="mt-4">
          <Btn onClick={guardarTratamiento}>
            {editandoId ? "Actualizar Tratamiento" : "Guardar Tratamiento"}
          </Btn>
        </div>
      </Card>

      <div className="grid lg:grid-cols-2 gap-6">
        {tratamientos.map((t) => (
          <Card key={t.id} className="p-5">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="font-bold text-foreground">{t.tipo}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{t.paciente}</p>
                <p className="text-xs text-muted-foreground">{t.odontologo}</p>
              </div>
              <Badge
                label={t.estado}
                color={t.estado === "Completado" ? "green" : t.estado === "Cancelado" ? "red" : "blue"}
              />
            </div>

            <div className="space-y-2 text-sm">
              <p><strong>Inicio:</strong> {t.fechaInicio}</p>
              <p><strong>Fin:</strong> {t.fechaFin}</p>
              <p className="text-muted-foreground">{t.observaciones}</p>
            </div>

            <div className="flex gap-2 mt-4">
              <Btn size="sm" variant="secondary" onClick={() => editarTratamiento(t)}>
                <Edit2 size={14} /> Editar
              </Btn>
              <Btn size="sm" variant="danger" onClick={() => eliminarTratamiento(t.id)}>
                <Trash2 size={14} /> Eliminar
              </Btn>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

// ─── 8. Patient Management (Dentist) ─────────────────────────────────────────

function PatientManagement({ setScreen }: { setScreen: (s: Screen) => void }) {
  const [search, setSearch] = useState("");
  const [patients, setPatients] = useState<any[]>([]);
  const [form, setForm] = useState({
    nombres: "",
    apellidos: "",
    dni: "",
    telefono: "",
    correo: "",
  });

  const [editandoId, setEditandoId] = useState<number | null>(null);

  const cargarPacientes = async () => {
    const res = await fetch("https://portal-odontologico-api.onrender.com/api/pacientes");
    const data = await res.json();
    setPatients(data);
  };

  const guardarPaciente = async () => {
  const url = editandoId
    ? `https://portal-odontologico-api.onrender.com/api/pacientes/${editandoId}`
    : "https://portal-odontologico-api.onrender.com/api/pacientes";

  await fetch(url, {
    method: editandoId ? "PUT" : "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(form),
  });

  setForm({ nombres: "", apellidos: "", dni: "", telefono: "", correo: "" });
  setEditandoId(null);
  cargarPacientes();
};

  const eliminarPaciente = async (id: number) => {
    await fetch(`https://portal-odontologico-api.onrender.com/api/pacientes/${id}`, {
      method: "DELETE",
    });
    cargarPacientes();
  };

  const editarPaciente = (p: any) => {
  setEditandoId(p.id);

  setForm({
      nombres: p.nombres,
      apellidos: p.apellidos,
      dni: p.dni,
      telefono: p.telefono,
      correo: p.correo,
    });
  };

  useEffect(() => {
    cargarPacientes();
  }, []);

  const filtered = patients.filter(p =>
    `${p.nombres} ${p.apellidos}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Gestión de Pacientes"
        subtitle={`${patients.length} pacientes registrados`}
        action={<Btn size="sm"><Plus size={14} /> Nuevo Paciente</Btn>}
      />

      <Card className="p-5">
        <h3 className="font-semibold mb-4">Registrar Paciente</h3>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <Input label="Nombres" value={form.nombres} onChange={(v) => setForm({ ...form, nombres: v })} />
          <Input label="Apellidos" value={form.apellidos} onChange={(v) => setForm({ ...form, apellidos: v })} />
          <Input label="DNI" value={form.dni} onChange={(v) => setForm({ ...form, dni: v })} />
          <Input label="Teléfono" value={form.telefono} onChange={(v) => setForm({ ...form, telefono: v })} />
          <Input label="Correo" value={form.correo} onChange={(v) => setForm({ ...form, correo: v })} />
        </div>

        <div className="mt-4">
          <Btn onClick={guardarPaciente}>
            {editandoId ? "Actualizar Paciente" : "Guardar Paciente"}
          </Btn>
        </div>
      </Card>

      <div className="flex gap-3">
        <div className="flex-1 flex items-center gap-3 bg-card border border-[#E2E8F0] rounded-xl px-4 py-2.5">
          <Search size={16} className="text-muted-foreground" />
          <input
            placeholder="Buscar paciente por nombre..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none flex-1"
          />
        </div>
      </div>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0]">
                {["ID", "Paciente", "DNI", "Teléfono", "Correo", "Estado", "Acciones"].map(h => (
                  <th key={h} className="text-left px-5 py-3.5 text-xs font-semibold text-muted-foreground uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-[#F1F5F9]">
              {filtered.map((p) => (
                <tr key={p.id} className="hover:bg-[#F8FAFC] transition-colors">
                  <td className="px-5 py-4 text-xs font-mono text-muted-foreground">#P-{p.id}</td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-[#1565C0] text-white text-xs font-bold flex items-center justify-center flex-shrink-0">
                        {`${p.nombres} ${p.apellidos}`.split(" ").map((n: string) => n[0]).join("").slice(0, 2)}
                      </div>
                      <span className="font-medium text-foreground">{p.nombres} {p.apellidos}</span>
                    </div>
                  </td>

                  <td className="px-5 py-4 text-muted-foreground">{p.dni}</td>
                  <td className="px-5 py-4 text-muted-foreground">{p.telefono}</td>
                  <td className="px-5 py-4 text-muted-foreground">{p.correo}</td>
                  <td className="px-5 py-4"><Badge label="Activo" color="green" /></td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1">
                      <button className="p-1.5 rounded-lg hover:bg-[#E3F2FD] text-[#1565C0] transition cursor-pointer" onClick={() => setScreen("clinical-history")}>
                        <Eye size={15} />
                      </button>
                      <button className="p-1.5 rounded-lg hover:bg-[#E3F2FD] text-[#1565C0] transition cursor-pointer" onClick={() => editarPaciente(p)}>
                        <ClipboardList size={15} />
                      </button>
                      <button className="p-1.5 rounded-lg hover:bg-red-50 text-red-500 transition cursor-pointer" onClick={() => eliminarPaciente(p.id)}>
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

// ─── 9. Diagnosis Registration ────────────────────────────────────────────────

function DiagnosisRegistration() {
  const teeth = Array.from({ length: 32 }, (_, i) => i + 1);
  const [selectedTeeth, setSelectedTeeth] = useState<number[]>([12, 21, 36]);

  return (
    <div className="space-y-6">
      <SectionHeader title="Registro de Diagnóstico" subtitle="María García López — #P-001" action={<Btn size="sm" variant="teal"><Check size={14} /> Guardar Diagnóstico</Btn>} />

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-5">
          {/* Odontogram */}
          <Card className="p-5">
            <h3 className="font-semibold text-foreground mb-4">Odontograma</h3>
            <div className="bg-[#F8FAFC] rounded-xl p-4 border border-[#E2E8F0]">
              <p className="text-xs text-muted-foreground mb-3 text-center">Superior derecho / Superior izquierdo</p>
              <div className="grid grid-cols-16 gap-1 mb-3" style={{ gridTemplateColumns: "repeat(16, 1fr)" }}>
                {teeth.slice(0, 16).map(n => (
                  <button
                    key={n}
                    onClick={() => setSelectedTeeth(prev => prev.includes(n) ? prev.filter(t => t !== n) : [...prev, n])}
                    className={`aspect-square rounded text-xs font-bold flex items-center justify-center cursor-pointer transition-all border ${selectedTeeth.includes(n) ? "bg-red-500 text-white border-red-600" : "bg-white border-[#E2E8F0] text-muted-foreground hover:border-[#1565C0]"}`}
                  >
                    {n}
                  </button>
                ))}
              </div>
              <p className="text-xs text-muted-foreground mb-3 text-center">Inferior derecho / Inferior izquierdo</p>
              <div className="grid grid-cols-16 gap-1" style={{ gridTemplateColumns: "repeat(16, 1fr)" }}>
                {teeth.slice(16).map(n => (
                  <button
                    key={n}
                    onClick={() => setSelectedTeeth(prev => prev.includes(n) ? prev.filter(t => t !== n) : [...prev, n])}
                    className={`aspect-square rounded text-xs font-bold flex items-center justify-center cursor-pointer transition-all border ${selectedTeeth.includes(n) ? "bg-amber-500 text-white border-amber-600" : "bg-white border-[#E2E8F0] text-muted-foreground hover:border-[#1565C0]"}`}
                  >
                    {n}
                  </button>
                ))}
              </div>
              <p className="text-xs text-muted-foreground text-center mt-3">
                Piezas seleccionadas: {selectedTeeth.join(", ")}
              </p>
            </div>
          </Card>

          {/* Diagnosis form */}
          <Card className="p-5">
            <h3 className="font-semibold text-foreground mb-4">Detalles del Diagnóstico</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <Select label="Tipo de diagnóstico" options={["Caries", "Gingivitis", "Periodontitis", "Maloclusión", "Fractura dental", "Pulpitis", "Otro"]} />
              <Select label="Severidad" options={["Leve", "Moderada", "Severa", "Crítica"]} />
              <Select label="Tratamiento indicado" options={["Obturación", "Extracción", "Endodoncia", "Profilaxis", "Ortodoncia", "Cirugía"]} />
              <Input label="Fecha del diagnóstico" type="date" value="2024-06-24" />
            </div>
            <div className="mt-4 flex flex-col gap-1.5">
              <label className="text-sm font-medium text-foreground">Observaciones clínicas</label>
              <textarea
                rows={4}
                className="w-full px-4 py-2.5 rounded-xl border border-[#E2E8F0] bg-[#F1F5F9] text-foreground text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[#64B5F6]"
                placeholder="Describe los hallazgos clínicos, sintomatología y recomendaciones..."
                defaultValue="Paciente presenta caries incipiente en piezas 12 y 21. Se observa leve inflamación gingival en sector anterosuperior. Se indica obturación con resina compuesta y refuerzo de técnica de higiene."
              />
            </div>
          </Card>
        </div>

        {/* Right sidebar */}
        <div className="space-y-5">
          <Card className="p-5">
            <h3 className="font-semibold text-foreground mb-4">Paciente</h3>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-[#1565C0] text-white font-bold flex items-center justify-center">MG</div>
              <div>
                <p className="font-semibold text-sm text-foreground">María García</p>
                <p className="text-xs text-muted-foreground">28 años · O+</p>
              </div>
            </div>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Última visita</span>
                <span className="font-medium">15 Jun 2024</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Tratamiento activo</span>
                <span className="font-medium">Ortodoncia</span>
              </div>
            </div>
            <div className="mt-3 pt-3 border-t border-[#E2E8F0]">
              <p className="text-xs font-semibold text-red-600 mb-1">⚠ Alergia: Penicilina</p>
            </div>
          </Card>

          <Card className="p-5">
            <h3 className="font-semibold text-foreground mb-3">Hallazgos</h3>
            <div className="space-y-2">
              {[
                { tooth: "12", condition: "Caries incipiente", color: "red" },
                { tooth: "21", condition: "Caries incipiente", color: "red" },
                { tooth: "36", condition: "Obturación previa", color: "blue" },
              ].map((h, i) => (
                <div key={i} className="flex items-center gap-2 p-2.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold ${h.color === "red" ? "bg-red-100 text-red-600" : "bg-blue-100 text-[#1565C0]"}`}>{h.tooth}</div>
                  <span className="text-xs text-foreground">{h.condition}</span>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-5">
            <h3 className="font-semibold text-foreground mb-3">Archivos adjuntos</h3>
            <div className="space-y-2">
              {["Radiografía panorámica.jpg", "Foto intraoral.jpg"].map(f => (
                <div key={f} className="flex items-center gap-2 p-2.5 rounded-lg border border-[#E2E8F0] text-xs text-muted-foreground">
                  <FileText size={14} className="text-[#1565C0]" /> {f}
                </div>
              ))}
            </div>
            <Btn variant="secondary" size="sm" className="mt-3 w-full justify-center"><Plus size={14} /> Adjuntar archivo</Btn>
          </Card>
        </div>
      </div>
    </div>
  );
}

// ─── 10. Appointment Management (Receptionist) ────────────────────────────────

function AppointmentManagement() {
  const [appointments, setAppointments] = useState<any[]>([]);
  const [pacientes, setPacientes] = useState<any[]>([]);
  const [odontologos, setOdontologos] = useState<any[]>([]);
  const [editandoId, setEditandoId] = useState<number | null>(null);

  const [form, setForm] = useState({
    paciente: "",
    odontologo: "",
    fecha: "",
    hora: "",
    motivo: "",
    estado: "Pendiente",
  });

  const cargarDatos = async () => {
    const citasRes = await fetch("https://portal-odontologico-api.onrender.com/api/citas");
    const pacientesRes = await fetch("https://portal-odontologico-api.onrender.com/api/pacientes");
    const odontologosRes = await fetch("https://portal-odontologico-api.onrender.com/api/odontologos");

    setAppointments(await citasRes.json());
    setPacientes(await pacientesRes.json());
    setOdontologos(await odontologosRes.json());
  };

  const guardarCita = async () => {
    const url = editandoId
      ? `https://portal-odontologico-api.onrender.com/api/citas/${editandoId}`
      : "https://portal-odontologico-api.onrender.com/api/citas";

    await fetch(url, {
      method: editandoId ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    setForm({
      paciente: "",
      odontologo: "",
      fecha: "",
      hora: "",
      motivo: "",
      estado: "Pendiente",
    });

    setEditandoId(null);
    cargarDatos();
  };

  const editarCita = (c: any) => {
    setEditandoId(c.id);
    setForm({
      paciente: c.paciente,
      odontologo: c.odontologo,
      fecha: c.fecha,
      hora: c.hora,
      motivo: c.motivo,
      estado: c.estado,
    });
  };

  const eliminarCita = async (id: number) => {
    await fetch(`https://portal-odontologico-api.onrender.com/api/citas/${id}`, {
      method: "DELETE",
    });

    cargarDatos();
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  const stats = [
    { label: "Total", value: appointments.length, color: "text-[#1565C0]" },
    { label: "Confirmadas", value: appointments.filter(a => a.estado === "Confirmada").length, color: "text-[#26A69A]" },
    { label: "Pendientes", value: appointments.filter(a => a.estado === "Pendiente").length, color: "text-amber-500" },
    { label: "Canceladas", value: appointments.filter(a => a.estado === "Cancelada").length, color: "text-red-500" },
  ];

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Gestión de Citas"
        subtitle="Registro y control de citas odontológicas"
        action={<Btn size="sm"><Plus size={14} /> Nueva Cita</Btn>}
      />

      <Card className="p-5">
        <h3 className="font-semibold mb-4">
          {editandoId ? "Editar Cita" : "Registrar Cita"}
        </h3>

        <div className="grid sm:grid-cols-2 lg:grid-cols-6 gap-3">
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-foreground">Paciente</label>
            <select
              value={form.paciente}
              onChange={(e) => setForm({ ...form, paciente: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-border bg-input-background text-sm"
            >
              <option value="">Seleccione paciente</option>
              {pacientes.map((p) => (
                <option key={p.id} value={`${p.nombres} ${p.apellidos}`}>
                  {p.nombres} {p.apellidos}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-foreground">Odontólogo</label>
            <select
              value={form.odontologo}
              onChange={(e) => setForm({ ...form, odontologo: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-border bg-input-background text-sm"
            >
              <option value="">Seleccione odontólogo</option>
              {odontologos.map((o) => (
                <option key={o.id} value={`${o.nombres} ${o.apellidos}`}>
                  {o.nombres} {o.apellidos} - {o.especialidad}
                </option>
              ))}
            </select>
          </div>

          <Input label="Fecha" type="date" value={form.fecha} onChange={(v) => setForm({ ...form, fecha: v })} />
          <Input label="Hora" type="time" value={form.hora} onChange={(v) => setForm({ ...form, hora: v })} />
          <Input label="Motivo" value={form.motivo} onChange={(v) => setForm({ ...form, motivo: v })} />

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-foreground">Estado</label>
            <select
              value={form.estado}
              onChange={(e) => setForm({ ...form, estado: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-border bg-input-background text-sm"
            >
              <option>Pendiente</option>
              <option>Confirmada</option>
              <option>Cancelada</option>
            </select>
          </div>
        </div>

        <div className="mt-4">
          <Btn onClick={guardarCita}>
            {editandoId ? "Actualizar Cita" : "Guardar Cita"}
          </Btn>
        </div>
      </Card>

      <div className="grid grid-cols-4 gap-4">
        {stats.map(s => (
          <Card key={s.label} className="p-4 text-center">
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
            <p className="text-xs text-muted-foreground mt-1">{s.label}</p>
          </Card>
        ))}
      </div>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0]">
                {["Hora", "Paciente", "Odontólogo", "Fecha", "Motivo", "Estado", "Acciones"].map(h => (
                  <th key={h} className="text-left px-4 py-3.5 text-xs font-semibold text-muted-foreground uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-[#F1F5F9]">
              {appointments.map((a) => (
                <tr key={a.id}>
                  <td className="px-4 py-3.5 font-semibold text-[#1565C0]">{a.hora}</td>
                  <td className="px-4 py-3.5">{a.paciente}</td>
                  <td className="px-4 py-3.5 text-muted-foreground">{a.odontologo}</td>
                  <td className="px-4 py-3.5">{a.fecha}</td>
                  <td className="px-4 py-3.5">{a.motivo}</td>
                  <td className="px-4 py-3.5">
                    <Badge label={a.estado} color={a.estado === "Confirmada" ? "green" : a.estado === "Cancelada" ? "red" : "amber"} />
                  </td>
                  <td className="px-4 py-3.5">
                    <button onClick={() => editarCita(a)} className="p-1.5 text-[#1565C0]">
                      <Edit2 size={14} />
                    </button>
                    <button onClick={() => eliminarCita(a.id)} className="p-1.5 text-red-500">
                      <XCircle size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

// ─── 11. User Management (Admin) ──────────────────────────────────────────────

function UserManagement() {
  const [odontologos, setOdontologos] = useState<any[]>([]);
  const [editandoId, setEditandoId] = useState<number | null>(null);

  const [form, setForm] = useState({
    nombres: "",
    apellidos: "",
    especialidad: "",
    telefono: "",
    correo: "",
  });
  const especialidades = [
  "Odontología General",
  "Ortodoncia",
  "Endodoncia",
  "Periodoncia",
  "Implantología",
  "Odontopediatría",
  "Cirugía Bucal",
  "Rehabilitación Oral",
  "Prótesis Dental",
  "Estética Dental",
  ];

  const cargarOdontologos = async () => {
    const res = await fetch("https://portal-odontologico-api.onrender.com/api/odontologos");
    const data = await res.json();
    setOdontologos(data);
  };

  const guardarOdontologo = async () => {
    const url = editandoId
      ? `https://portal-odontologico-api.onrender.com/api/odontologos/${editandoId}`
      : "https://portal-odontologico-api.onrender.com/api/odontologos";

    await fetch(url, {
      method: editandoId ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    setForm({ nombres: "", apellidos: "", especialidad: "", telefono: "", correo: "" });
    setEditandoId(null);
    cargarOdontologos();
  };

  const editarOdontologo = (o: any) => {
    setEditandoId(o.id);
    setForm({
      nombres: o.nombres,
      apellidos: o.apellidos,
      especialidad: o.especialidad,
      telefono: o.telefono,
      correo: o.correo,
    });
  };

  const eliminarOdontologo = async (id: number) => {
    await fetch(`https://portal-odontologico-api.onrender.com/api/odontologos/${id}`, {
      method: "DELETE",
    });
    cargarOdontologos();
  };

  useEffect(() => {
    cargarOdontologos();
  }, []);

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Gestión de Odontólogos"
        subtitle={`${odontologos.length} odontólogos registrados`}
        action={<Btn size="sm"><Plus size={14} /> Nuevo Odontólogo</Btn>}
      />

      <Card className="p-5">
        <h3 className="font-semibold mb-4">
          {editandoId ? "Editar Odontólogo" : "Registrar Odontólogo"}
        </h3>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <Input label="Nombres" value={form.nombres} onChange={(v) => setForm({ ...form, nombres: v })} />
          <Input label="Apellidos" value={form.apellidos} onChange={(v) => setForm({ ...form, apellidos: v })} />
          <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-foreground">
            Especialidad
          </label>

          <select
            value={form.especialidad}
            onChange={(e) =>
              setForm({
                ...form,
                especialidad: e.target.value,
              })
            }
            className="w-full px-4 py-2.5 rounded-xl border border-border bg-input-background text-sm"
          >
            <option value="">Seleccione una especialidad</option>

            {especialidades.map((esp) => (
              <option key={esp} value={esp}>
                {esp}
              </option>
            ))}
          </select>
        </div>
          <Input label="Teléfono" value={form.telefono} onChange={(v) => setForm({ ...form, telefono: v })} />
          <Input label="Correo" value={form.correo} onChange={(v) => setForm({ ...form, correo: v })} />
        </div>

        <div className="mt-4">
          <Btn onClick={guardarOdontologo}>
            {editandoId ? "Actualizar Odontólogo" : "Guardar Odontólogo"}
          </Btn>
        </div>
      </Card>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0]">
                {["ID", "Nombre", "Especialidad", "Teléfono", "Correo", "Estado", "Acciones"].map(h => (
                  <th key={h} className="text-left px-5 py-3.5 text-xs font-semibold text-muted-foreground uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-[#F1F5F9]">
              {odontologos.map((o) => (
                <tr key={o.id} className="hover:bg-[#F8FAFC] transition-colors">
                  <td className="px-5 py-4 text-xs font-mono text-muted-foreground">#O-{o.id}</td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-[#1565C0] text-white text-xs font-bold flex items-center justify-center flex-shrink-0">
                        {`${o.nombres} ${o.apellidos}`.split(" ").map((n: string) => n[0]).join("").slice(0, 2)}
                      </div>
                      <span className="font-medium text-foreground">{o.nombres} {o.apellidos}</span>
                    </div>
                  </td>

                  <td className="px-5 py-4"><Badge label={o.especialidad} color="blue" /></td>
                  <td className="px-5 py-4 text-muted-foreground">{o.telefono}</td>
                  <td className="px-5 py-4 text-muted-foreground text-xs">{o.correo}</td>
                  <td className="px-5 py-4"><Badge label="Activo" color="green" /></td>

                  <td className="px-5 py-4">
                    <div className="flex gap-1">
                      <button onClick={() => editarOdontologo(o)} className="p-1.5 rounded-lg hover:bg-[#E3F2FD] text-[#1565C0] transition cursor-pointer">
                        <Edit2 size={14} />
                      </button>
                      <button onClick={() => eliminarOdontologo(o.id)} className="p-1.5 rounded-lg hover:bg-red-50 text-red-500 transition cursor-pointer">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

// ─── 12. Reports & Statistics ─────────────────────────────────────────────────

function Reports() {
  const [dashboard, setDashboard] = useState({
    pacientes: 0,
    citas: 0,
    odontologos: 0,
    tratamientos: 0,
    historiales: 0,
    mensaje: "",
  });

  useEffect(() => {
    fetch("https://portal-odontologico-api.onrender.com/api/dashboard")
      .then((res) => res.json())
      .then((data) => setDashboard(data));
  }, []);

  const monthlyData = [
    { mes: "Ene", citas: 5, pacientes: 3, ingresos: 1200 },
    { mes: "Feb", citas: 8, pacientes: 5, ingresos: 1800 },
    { mes: "Mar", citas: 12, pacientes: 7, ingresos: 2500 },
    { mes: "Abr", citas: 15, pacientes: 10, ingresos: 3100 },
    { mes: "May", citas: 18, pacientes: 12, ingresos: 3900 },
    { mes: "Jun", citas: dashboard.citas, pacientes: dashboard.pacientes, ingresos: dashboard.citas * 120 },
  ];

  const treatmentData = [
    { name: "Tratamientos", value: dashboard.tratamientos, color: "#1565C0" },
    { name: "Historiales", value: dashboard.historiales, color: "#26A69A" },
    { name: "Odontólogos", value: dashboard.odontologos, color: "#64B5F6" },
  ];

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Reportes y Estadísticas"
        subtitle="Vista ejecutiva con datos reales del sistema"
        action={<Btn size="sm" variant="secondary"><Download size={14} /> Exportar</Btn>}
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Pacientes registrados"
          value={String(dashboard.pacientes)}
          sub="Datos desde PostgreSQL"
          icon={<Users size={20} className="text-[#1565C0]" />}
          color="bg-[#E3F2FD]"
        />

        <MetricCard
          title="Citas registradas"
          value={String(dashboard.citas)}
          sub="Total de citas guardadas"
          icon={<Calendar size={20} className="text-[#26A69A]" />}
          color="bg-teal-50"
        />

        <MetricCard
          title="Odontólogos"
          value={String(dashboard.odontologos)}
          sub="Profesionales activos"
          icon={<Stethoscope size={20} className="text-purple-500" />}
          color="bg-purple-50"
        />

        <MetricCard
          title="Tratamientos"
          value={String(dashboard.tratamientos)}
          sub="Planes clínicos registrados"
          icon={<Activity size={20} className="text-amber-500" />}
          color="bg-amber-50"
        />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 p-5">
          <h3 className="font-semibold text-foreground mb-4">
            Tendencia mensual — Citas y Pacientes
          </h3>

          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="mes" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="citas" stroke="#1565C0" strokeWidth={2} />
                <Line type="monotone" dataKey="pacientes" stroke="#26A69A" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-5">
          <h3 className="font-semibold text-foreground mb-4">
            Distribución del Sistema
          </h3>

          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <RechartsPie>
                <Pie
                  data={treatmentData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={55}
                  outerRadius={90}
                  paddingAngle={4}
                >
                  {treatmentData.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </RechartsPie>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <Card className="p-5">
        <h3 className="font-semibold text-foreground mb-4">Resumen del MVP</h3>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <Badge label={`Pacientes: ${dashboard.pacientes}`} color="blue" />
          <Badge label={`Citas: ${dashboard.citas}`} color="green" />
          <Badge label={`Odontólogos: ${dashboard.odontologos}`} color="blue" />
          <Badge label={`Tratamientos: ${dashboard.tratamientos}`} color="amber" />
          <Badge label={`Historiales: ${dashboard.historiales}`} color="gray" />
        </div>

        <p className="text-sm text-muted-foreground mt-4">
          El sistema integra frontend React, backend Java Spring Boot y base de datos PostgreSQL.
        </p>
      </Card>
    </div>
  );
}

// ─── Root ─────────────────────────────────────────────────────────────────────

export default function App() {
  const [screen, setScreen] = useState<Screen>("landing");
  const [user, setUser] = useState<AppUser | null>(null);

  const handleLogin = (role: UserRole) => {
    setUser(DEMO_USERS[role]);
    const defaultScreen: Record<UserRole, Screen> = {
      patient: "patient-dashboard",
      dentist: "patient-management",
      receptionist: "appointment-management",
      admin: "reports",
    };
    setScreen(defaultScreen[role]);
  };

  const handleLogout = () => {
    setUser(null);
    setScreen("landing");
  };

  // Public screens
  if (screen === "landing") return <LandingPage onLogin={() => setScreen("login")} />;
  if (screen === "login") return <LoginPage onLogin={handleLogin} />;

  // Authenticated screens
  if (!user) return <LoginPage onLogin={handleLogin} />;

  const renderScreen = () => {
    switch (screen) {
      case "patient-dashboard": return <PatientDashboard setScreen={setScreen} />;
      case "book-appointment": return <BookAppointment setScreen={setScreen} />;
      case "appointment-confirmation": return <AppointmentConfirmation setScreen={setScreen} />;
      case "clinical-history": return <ClinicalHistory />;
      case "treatments": return <Treatments />;
      case "patient-management": return <PatientManagement setScreen={setScreen} />;
      case "diagnosis": return <DiagnosisRegistration />;
      case "appointment-management": return <AppointmentManagement />;
      case "user-management": return <UserManagement />;
      case "reports": return <Reports />;
      default: return <PatientDashboard setScreen={setScreen} />;
    }
  };

  return (
    <AppLayout user={user} screen={screen} setScreen={setScreen} onLogout={handleLogout}>
      {renderScreen()}
    </AppLayout>
  );
}
