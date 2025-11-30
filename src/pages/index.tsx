import { Geist, Geist_Mono } from "next/font/google";
import { useAccount, useConnect, useDisconnect } from "wagmi";
import { injected } from "wagmi/connectors";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function Home() {
  const { address, isConnected } = useAccount();
  const { connect } = useConnect();
  const { disconnect } = useDisconnect();

  return (
    <div
      className={`${geistSans.className} ${geistMono.className} flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black`}
    >
      {isConnected ? (
        <button
          onClick={() => disconnect()}
          className="rounded-lg bg-pink-600 px-6 py-3 font-medium text-white hover:bg-pink-500"
        >
          {address?.slice(0, 6)}...{address?.slice(-4)}
        </button>
      ) : (
        <button
          onClick={() => connect({ connector: injected() })}
          className="rounded-lg bg-pink-600 px-6 py-3 font-medium text-white hover:bg-pink-500"
        >
          Connect Wallet
        </button>
      )}
    </div>
  );
}
