import Link from "next/link";

export default async function Phones() {
  const response = await fetch(
    "https://dummyjson.com/products/category/smartphones",
  );

  const data = await response.json();
  const phonesList = data.products;
  console.log(phonesList);

  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <h1 className="text-3xl font-bold mb-2 mt-5 text-black">📱 Утаснууд</h1>
      <p className="text-gray-500 mb-6">{phonesList.length} утас</p>

      <div className="grid grid-cols-4 gap-5">
        {phonesList.map((phone, index) => (
          <Link
            href={`/phones/${phone.id}`}
            key={index}
            className="bg-white rounded-xl p-4"
          >
            <img src={phone.thumbnail} className="h-30 w-30" />

            <h2 className="font-bold mt-3 text-black">{phone.title}</h2>

            <p className="text-gray-500">${phone.price}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
