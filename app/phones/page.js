import Link from "next/link";

export default async function Phones() {
  const response = await fetch(
    "https://dummyjson.com/products/category/smartphones",
  );

  if (!response.ok) {
    throw new Error("Утасны жагсаалт татахад алдаа гарлаа");
  }

  const data = await response.json();
  const phones = data.products;

  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <h1 className="text-3xl font-bold mb-2 mt-5 text-black">📱 Утаснууд</h1>

      <p className="text-gray-500 mb-6">{phones.length} утас</p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
        {phones.map((phone) => (
          <Link
            href={`/phones/${phone.id}`}
            key={phone.id}
            className="bg-white rounded-xl p-4"
          >
            <img
              src={phone.thumbnail}
              alt={phone.title}
              className="h-30 w-30 object-contain"
            />

            <h2 className="font-bold mt-3 text-black">{phone.title}</h2>

            <p className="text-gray-500">${phone.price}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
