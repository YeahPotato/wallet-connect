import { WalletButton } from "@/components/wallet-button";
import { WalletInfo } from "@/components/wallet-info";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col grid-bg">
      {/* 顶部导航栏 */}
      <header className="sticky top-0 z-50 flex items-center justify-between border-b border-border/50 bg-background/80 px-6 py-3 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
            <span className="text-lg">⚡</span>
          </div>
          <h1 className="text-lg font-bold tracking-tight">Web3 Wallet</h1>
        </div>
        <WalletButton />
      </header>

      {/* 主内容区 */}
      <main className="flex flex-1 items-center justify-center p-6">
        <div className="glow w-full max-w-md">
          <WalletInfo />
        </div>
      </main>

      {/* 底部 */}
      <footer className="border-t border-border/50 py-4 text-center text-xs text-muted-foreground">
        Powered by wagmi + viem + shadcn/ui
      </footer>
    </div>
  );
}
