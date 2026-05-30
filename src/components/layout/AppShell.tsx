import { TabBar } from "@/components/tabbar/TabBar";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto min-h-screen w-full max-w-[430px] bg-canvas">
      <main className="min-h-screen pb-[92px]">{children}</main>
      <TabBar />
    </div>
  );
}
