import type { ReactNode } from "react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

export default function SlipstreamShiftLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar initials="KS" />
      <main className="flex-1">{children}</main>
      <Footer profile={null} />
    </div>
  );
}
