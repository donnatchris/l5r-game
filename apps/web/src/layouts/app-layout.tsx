import { Outlet } from "react-router-dom";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/toast";

export default function AppLayout() {
  return (
    <TooltipProvider>
      <main className="min-h-screen">
        <Outlet />
        <Toaster />
      </main>
    </TooltipProvider>
  );
}
