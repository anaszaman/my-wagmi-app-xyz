import { getDefaultConfig } from "connectkit";
import { createConfig } from "wagmi";
import { defineChain } from "viem";

export const monad = defineChain({
  id: 143,
  name: "Monad",
  nativeCurrency: {
    name: "MON",
    symbol: "MON",
    decimals: 18,
  },
  rpcUrls: {
    default: {
      http: ["https://rpc.monad.xyz"],
    },
  },
  blockExplorers: {
    default: {
      name: "Monad Explorer",
      url: "https://monadvision.com",
    },
  },
  contracts: {
    multicall3: {
      address: "0xcA11bde05977b3631167028862bE2a173976CA11",
      blockCreated: 251449,
    },
  },
});

export const config = createConfig(
  getDefaultConfig({
    chains: [monad],
    walletConnectProjectId: process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || "",
    appName: "AethonSwap",
    appDescription: "AethonSwap dApp",
    appUrl: "https://aethonswap.com",
    appIcon: "/favicon.ico",
  })
);
