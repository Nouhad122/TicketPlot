import type { Metadata } from "next";
import { LoginForm } from "@/components/auth/LoginForm";

export const metadata: Metadata = {
  title: "Sign In — TicketPilot",
};

export default function LoginPage() {
  return (
    <div className="min-h-screen flex">
      {/* Left branding panel */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-between bg-slate-900 p-12 relative overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-indigo-500 rounded-full -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-indigo-400 rounded-full translate-x-1/3 translate-y-1/3" />
        </div>

        <div className="relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-indigo-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-base">TP</span>
            </div>
            <span className="text-white font-semibold text-xl tracking-tight">
              TicketPilot
            </span>
          </div>
        </div>

        <div className="relative z-10 space-y-6">
          <blockquote className="text-slate-300 text-lg leading-relaxed italic">
            &ldquo;TicketPilot cut our response time by 80%. Our customers can&apos;t
            tell the difference between AI and our best agents.&rdquo;
          </blockquote>
          <div>
            <p className="text-white font-medium">Maria Santos</p>
            <p className="text-slate-400 text-sm">Head of Support, Acme Corp</p>
          </div>
        </div>

        <div className="relative z-10 grid grid-cols-3 gap-6">
          {[
            { value: "98%", label: "CSAT Score" },
            { value: "< 2min", label: "Avg Response" },
            { value: "50k+", label: "Tickets/Month" },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="text-white text-2xl font-bold">{stat.value}</p>
              <p className="text-slate-400 text-xs mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Right login panel */}
      <div className="flex-1 flex flex-col items-center justify-center p-8 bg-white">
        {/* Mobile logo */}
        <div className="lg:hidden flex items-center gap-3 mb-10">
          <div className="w-9 h-9 bg-indigo-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-base">TP</span>
          </div>
          <span className="font-semibold text-xl text-slate-900 tracking-tight">
            TicketPilot
          </span>
        </div>

        <div className="w-full max-w-sm">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-slate-900">Welcome back</h1>
            <p className="text-slate-500 text-sm mt-1">
              Sign in to your TicketPilot dashboard
            </p>
          </div>

          <LoginForm />
        </div>
      </div>
    </div>
  );
}
