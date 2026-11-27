import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-100 flex justify-center items-center text-black">
      <div className="text-center">
        <h1 className="font-bold text-5xl"> 📱 Pine Phone Shop</h1>
        <p className=" text-slate-500 text-2xl m-4"> Шинэ утсаа эндээс сонго</p>
        <Link
          href="/phones"
          className="inline-block bg-slate-900 text-white px-6 py-3 rounded-xl mt-"
        >
          Утаснууд үзэх →
        </Link>
      </div>
    </div>
  );
}
