"use client";

import { formatUnits } from "viem";
import { useAccount, useBalance } from "wagmi";
import { TransferForm } from "@/components/transfer-form";

export function WalletInfo() {
  const { address, isConnected, chain } = useAccount();
  const { data: balance } = useBalance({ address });

  if (!isConnected) {
    return (
      <div className="flex flex-col items-center gap-6 rounded-2xl border border-border/60 bg-card p-10 text-center card-hover">
        {/* 图标区 */}
        <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/10 ring-1 ring-primary/20">
          <span className="text-4xl">🦊</span>
        </div>
        {/* 文案 */}
        <div className="space-y-2">
          <h2 className="text-2xl font-bold tracking-tight">连接你的钱包</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            点击右上角按钮，连接 MetaMask 或其他钱包，
            <br />
            开始体验 Web3 功能
          </p>
        </div>
        {/* 装饰标签 */}
        <div className="flex gap-2">
          <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
            Ethereum
          </span>
          <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
            Sepolia
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 rounded-2xl border border-border/60 bg-card p-8 card-hover">
      {/* 头部 */}
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 ring-1 ring-primary/20">
          <span className="text-lg">👤</span>
        </div>
        <div>
          <h2 className="text-lg font-semibold">钱包已连接</h2>
          <p className="text-xs text-muted-foreground">账户信息</p>
        </div>
        <div className="ml-auto flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-0.5">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs font-medium text-emerald-500">在线</span>
        </div>
      </div>

      {/* 分割线 */}
      <div className="h-px bg-border/60" />

      {/* 信息列表 */}
      <div className="space-y-3">
        {/* 地址 */}
        <div className="flex items-center justify-between rounded-xl bg-muted/50 p-3">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10 text-xs">📍</span>
            <span className="text-sm text-muted-foreground">地址</span>
          </div>
          <span className="rounded-md bg-background px-2 py-1 font-mono text-xs">
            {address?.slice(0, 8)}...{address?.slice(-6)}
          </span>
        </div>

        {/* 网络 */}
        <div className="flex items-center justify-between rounded-xl bg-muted/50 p-3">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10 text-xs">🌐</span>
            <span className="text-sm text-muted-foreground">网络</span>
          </div>
          <span className="rounded-md bg-background px-2 py-1 text-xs font-medium">
            {chain?.name ?? "未知"}
          </span>
        </div>

        {/* 余额 */}
        <div className="flex items-center justify-between rounded-xl bg-muted/50 p-3">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10 text-xs">💎</span>
            <span className="text-sm text-muted-foreground">余额</span>
          </div>
          <span className="rounded-md bg-background px-2 py-1 font-mono text-xs">
            {balance
              ? `${Number(formatUnits(balance.value, balance.decimals)).toFixed(4)} ${balance.symbol}`
              : "加载中..."}
          </span>
        </div>
      </div>

      {/* 分割线 */}
      <div className="h-px bg-border/60" />

      {/* 转账区域 */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10 text-xs">💸</span>
          <span className="text-sm font-medium">转账</span>
        </div>
        <TransferForm />
      </div>
    </div>
  );
}
