import { http, createConfig } from "wagmi";
import { mainnet, sepolia } from "wagmi/chains";
import { injected } from "wagmi/connectors";

// RPC 端点
const mainnetRpc = process.env.NEXT_PUBLIC_ALCHEMY_MAINNET || "https://mainnet.infura.io/v3/68aa1e6a74b24e7c963ecb4d8df538b0";
const sepoliaRpc = process.env.NEXT_PUBLIC_ALCHEMY_SEPOLIA || "https://mainnet.infura.io/v3/68aa1e6a74b24e7c963ecb4d8df538b0";

// 注册多个 injected 钱包，通过 target 指定检测 window 上的哪个对象
// 如果用户没安装该钱包，连接器会自动标记为不可用
export const config = createConfig({
  chains: [mainnet, sepolia],
  connectors: [
    injected({ target: "metaMask" }),          // 检测 window.ethereum.isMetaMask
    injected({ target: "coinbaseWallet" }),    // 检测 window.ethereum.isCoinbaseWallet
    injected({ target: "okxWallet" }),         // 检测 window.okxwallet
    injected({ target: "rabby" }),             // 检测 window.ethereum.isRabby
  ],
  transports: {
    [mainnet.id]: http(mainnetRpc),
    [sepolia.id]: http(sepoliaRpc),
  },
  ssr: true,
});
