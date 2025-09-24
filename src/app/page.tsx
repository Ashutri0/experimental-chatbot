import Link from "next/link";

export default function Home() {
  return (
    <>
      <div className="text-white h-dvh flex flex-col gap-3 justify-center items-center">
        <h1 className="">Welcome to the experimental ChatBot</h1>
        <Link href="/chat" className="w-40 flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold p-2.5 rounded-lg transition-colors duration-200">Go to Chat</Link>
      </div>

    </>
  );
}
