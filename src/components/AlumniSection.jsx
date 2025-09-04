import React from "react";

const alumni = [
  {
    name: "Microsoft",
    role: "CS/IT",
    img: "/public/human1.jpg", // replace with actual image
  },
  {
    name: "Persistent",
    role: "Tier 2/3 college",
    img: "/public/human4.jpg",
  },
  {
    name: "Media.net",
    role: "Tier 2/3 college",
    img: "/public/human2.jpeg",
  },
  {
    name: "Calsoft",
    role: "Service to product",
    img: "/public/human3.jpg",
  },
  {
    name: "PayPal",
    role: "CS/IT",
    img: "/public/human5.webp",
  },
];

export default function AlumniSection() {
  return (
    <section className="py-12 bg-white">
      <h2 className="text-center text-2xl font-bold text-gray-800 mb-10">
        Our Ninjas at top tech companies
      </h2>

      <div className="flex flex-wrap justify-center gap-10">
        {alumni.map((item, index) => (
          <div key={index} className="text-center">
            <img
              src={item.img}
              alt={item.name}
              className="w-20 h-20 rounded-full mx-auto shadow-md"
            />
            <h3 className="mt-3 font-semibold text-gray-700">{item.name}</h3>
            <p className="text-sm text-gray-500">{item.role}</p>
          </div>
        ))}
      </div>
    </section>
  );
}