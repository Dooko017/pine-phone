import Link from "next/link";

export default async function PhonesDetail({ params }) {
  const { id } = await params;

  const response = await fetch(`https://dummyjson.com/products/${id}`);

  if (!response.ok) {
    return (
      <div className="min-h-screen bg-slate-100 flex flex-col  justify-center items-center text-black">
        <h1 className=" text-5xl">🥲</h1>
        <p className="text-3xl font-bold  m-4">{id} дугаартай утас олдсонгүй</p>
        <Link href="/phones" className="text-blue-500 mt-5 underline">
          ← Утаснууд руу буцах
        </Link>
      </div>
    );
  }
  const phone = await response.json();

  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <div className="flex flex-col  justify-center items-center">
        <Link href="/phones" className="text-blue-500 underline ">
          ← Утаснууд руу буцах
        </Link>
        <div className="bg-white w-full max-w-[1100px] rounded-2xl p-8 mt-6 grid grid-cols-1 md: grid-cols-2 gap-8">
          <img src={phone.thumbnail} />
          <div>
            <h1 className="text-gray-400 font-semibold uppercase">
              {phone.brand}{" "}
            </h1>
            <h1 className="text-3xl font-bold text-slate-800">{phone.title}</h1>
            <h1 className="mt-3 text-black">⭐️ {phone.rating}</h1>
            <h1 className="text-gray-600 mt-4">{phone.description}</h1>
            <h2 className="text-3xl text-black font-bold mt-4">
              ${phone.price}
            </h2>
          </div>
        </div>
      </div>
    </div>
  );
}
