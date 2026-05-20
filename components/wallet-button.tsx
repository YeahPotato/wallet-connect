"use client";

import { useState } from "react";
import { useAccount, useConnect, useDisconnect } from "wagmi";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

function formatAddress(address: string) {
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

const WALLET_ICONS: Record<string, string> = {
  metaMask: "🦊",
  coinbaseWallet: "🔵",
  okxWallet: "⭕",
  rabby: "🐰",
  injected: "🪪",
};

function getWalletIcon(name: string) {
  const lower = name.toLowerCase();
  for (const [key, icon] of Object.entries(WALLET_ICONS)) {
    if (lower.includes(key)) return icon;
  }
  return "💰";
}

const WALLET_NAMES: Record<string, string> = {
  metaMask: "MetaMask",
  coinbaseWallet: "Coinbase Wallet",
  okxWallet: "OKX Wallet",
  rabby: "Rabby",
  injected: "浏览器钱包",
};

function getWalletDisplayName(name: string) {
  const lower = name.toLowerCase();
  for (const [key, displayName] of Object.entries(WALLET_NAMES)) {
    if (lower.includes(key)) return displayName;
  }
  return name;
}

export function WalletButton() {
  const { address, isConnected } = useAccount();
  const { connectors, connect, isPending } = useConnect();
  const { disconnect } = useDisconnect();
  const [open, setOpen] = useState(false);

  // 已连接：显示地址 + 下拉菜单
  if (isConnected && address) {
    return (
      <DropdownMenu>
        <DropdownMenuTrigger
          className="inline-flex h-9 items-center justify-center gap-2 rounded-lg border border-border/60 bg-card px-3 text-sm font-medium font-mono transition-colors hover:bg-muted hover:border-primary/40"
        >
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          {formatAddress(address)}
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-40">
          <DropdownMenuItem
            onClick={() => disconnect()}
            className="text-red-400 focus:text-red-400 focus:bg-red-500/10"
          >
            断开连接
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }

  const installedConnectors = connectors.filter((c) => c.ready !== false && c.icon);

  // 没有安装任何钱包
  if (installedConnectors.length === 0) {
    return (
      <Button
        onClick={() => window.open("https://metamask.io/download/", "_blank")}
        className="bg-primary hover:bg-primary/80 text-primary-foreground"
      >
        安装 MetaMask
      </Button>
    );
  }

  // 只有一个钱包：直接连接
  if (installedConnectors.length === 1) {
    return (
      <Button
        onClick={() => connect({ connector: installedConnectors[0] })}
        disabled={isPending}
        className="bg-primary hover:bg-primary/80 text-primary-foreground"
      >
        {isPending ? (
          <span className="flex items-center gap-2">
            <span className="h-3 w-3 animate-spin rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground" />
            连接中...
          </span>
        ) : (
          "连接钱包"
        )}
      </Button>
    );
  }

  // 多个钱包：弹窗选择
  return (
    <>
      <Button
        onClick={() => setOpen(true)}
        className="bg-primary hover:bg-primary/80 text-primary-foreground"
      >
        连接钱包
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="border-border/60 bg-card sm:max-w-[380px]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-primary/10 text-sm">🔗</span>
              选择钱包
            </DialogTitle>
          </DialogHeader>
          <div className="flex flex-col gap-2 pt-2">
            {installedConnectors.map((connector) => (
              <button
                key={connector.uid}
                onClick={() => {
                  connect({ connector });
                  setOpen(false);
                }}
                disabled={isPending}
                className="wallet-option flex w-full items-center gap-3 rounded-xl border border-border/60 px-4 py-3.5 text-left text-sm font-medium disabled:opacity-50"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-muted text-xl">
                {connector.icon ? <img src={connector.icon} />:getWalletIcon(connector.name)}
                </span>
                <div className="flex flex-col">
                  <span className="text-sm font-medium">{getWalletDisplayName(connector.name)}</span>
                  <span className="text-xs text-muted-foreground">已安装</span>
                </div>
                <span className="ml-auto text-muted-foreground">→</span>
              </button>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
