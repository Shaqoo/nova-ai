import { DashboardSidebar } from "@/components/DashboardSidebar";
import { CommandPalette } from "@/components/CommandPalette";
import { ToastProvider } from "@/components/Toast";
import { OnboardingModal } from "@/components/OnboardingModal";
import { Plus, Bell, Search } from "lucide-react";
import Link from "next/link";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ToastProvider>
      <div className="flex h-screen bg-background overflow-hidden">
        <DashboardSidebar />
        <main className="flex-1 overflow-y-auto relative flex flex-col">
          {/* Top bar */}
          <div className="h-16 border-b border-white/5 flex items-center justify-between px-6 bg-black/30 backdrop-blur-xl shrink-0 sticky top-0 z-30">
            <CommandPalette />
            <div className="flex items-center gap-3 ml-auto">
              <button className="relative p-2 rounded-xl hover:bg-white/10 transition-colors text-white/50 hover:text-white">
                <Bell className="w-5 h-5" />
                <div className="absolute top-1.5 right-1.5 w-2 h-2 bg-electric-blue rounded-full" />
              </button>
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-electric-blue/80 to-purple-accent/80 flex items-center justify-center text-sm font-bold cursor-pointer hover:scale-105 transition-transform">
                A
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            {children}
          </div>
        </main>

        {/* Floating action button */}
        <Link
          href="/dashboard/chat"
          className="fixed bottom-8 right-8 w-14 h-14 rounded-full bg-gradient-to-br from-electric-blue to-purple-accent text-white shadow-[0_0_30px_rgba(77,163,255,0.4)] flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-50"
          id="fab-new-chat"
        >
          <Plus className="w-6 h-6" />
        </Link>

        <OnboardingModal />
      </div>
    </ToastProvider>
  );
}
