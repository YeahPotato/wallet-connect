"use client";

import { useState } from "react";
import { parseEther, formatUnits } from "viem";
import { useConnection, useBalance, useSendTransaction, useWaitForTransactionReceipt } from "wagmi";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function TransferForm() {
  const { address } = useConnection();
  const { data: balance } = useBalance({ address });

  const [to, setTo] = useState("");
  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");

  // 发送交易
  const { mutate, data: hash, isPending: isSending } = useSendTransaction();

  // 等待交易确认
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({ hash });

  function handleTransfer() {
    setError("");

    // 校验地址
    if (!to || !to.startsWith("0x") || to.length !== 42) {
      setError("请输入有效的以太坊地址（0x 开头，42 位）");
      return;
    }

    // 校验金额
    if (!amount || Number(amount) <= 0) {
      setError("请输入有效的转账金额");
      return;
    }

    // 校验余额
    if (balance && Number(amount) > Number(formatUnits(balance.value, balance.decimals))) {
      setError("余额不足");
      return;
    }

    // 发起交易
    mutate({
      to: to as `0x${string}`,
      value: parseEther(amount),
    });
  }

  // 交易成功后重置表单
  function handleReset() {
    setTo("");
    setAmount("");
    setError("");
  }

  // 交易已确认
  if (isSuccess) {
    return (
      <div className="space-y-4">
        <div className="flex flex-col items-center gap-3 rounded-xl bg-emerald-500/10 p-4 text-center">
          <span className="text-3xl">✅</span>
          <div>
            <p className="font-medium text-emerald-400">转账成功！</p>
            <p className="mt-1 break-all font-mono text-xs text-muted-foreground">
              Tx: {hash}
            </p>
          </div>
        </div>
        <Button
          onClick={handleReset}
          className="w-full bg-primary hover:bg-primary/80 text-primary-foreground"
        >
          继续转账
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {/* 收款地址 */}
      <div className="space-y-1.5">
        <label className="text-xs font-medium text-muted-foreground">收款地址</label>
        <Input
          placeholder="0x..."
          value={to}
          onChange={(e) => setTo(e.target.value)}
          className="bg-background font-mono text-sm"
          disabled={isSending || isConfirming}
        />
      </div>

      {/* 转账金额 */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <label className="text-xs font-medium text-muted-foreground">转账金额</label>
          {balance && (
            <button
              onClick={() => setAmount(Number(formatUnits(balance.value, balance.decimals)).toFixed(4))}
              className="text-xs text-primary hover:underline"
            >
              余额: {Number(formatUnits(balance.value, balance.decimals)).toFixed(4)} {balance.symbol}
            </button>
          )}
        </div>
        <Input
          type="number"
          placeholder="0.01"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="bg-background font-mono text-sm"
          disabled={isSending || isConfirming}
          min="0"
          step="0.001"
        />
      </div>

      {/* 错误提示 */}
      {error && (
        <p className="rounded-lg bg-destructive/10 px-3 py-2 text-xs text-destructive">
          {error}
        </p>
      )}

      {/* 转账按钮 */}
      <Button
        onClick={handleTransfer}
        disabled={isSending || isConfirming}
        className="w-full bg-primary hover:bg-primary/80 text-primary-foreground"
      >
        {isSending ? "确认中..." : isConfirming ? "交易确认中..." : "转账"}
      </Button>
    </div>
  );
}
