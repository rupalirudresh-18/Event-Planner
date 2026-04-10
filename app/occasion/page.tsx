"use client";
import { useRouter } from "next/navigation";

export default function Occasion() {
  const router = useRouter();

  const occasions = [
  { name: "Birthday Party", image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d" },
  { name: "Housewarming", image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2" },
  { name: "Get Together", image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac" },
  { name: "Pooja", image: "/images/pooja.jfif"  },
  { name: "Corporate Workshop", image: "https://images.unsplash.com/photo-1552664730-d307ca884978" },
  { name: "Wedding", image: "https://images.unsplash.com/photo-1529636798458-92182e662485" },
];

  const handleClick = (eventName: string) => {
    router.push(`/role?event=${eventName}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-purple-300 to-purple-200 p-6">
      <h1 className="text-3xl font-bold text-center mb-6">
        Select Occasion 🎉
      </h1>

      {/* Search Bar */}
      <div className="flex justify-center mb-6">
        <input
          type="text"
          placeholder="Enter your occasion..."
          className="p-3 w-1/2 rounded-lg border"
        />
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {occasions.map((item, index) => (
          <div
            key={index}
            onClick={() => handleClick(item.name)}
            className="cursor-pointer bg-white rounded-xl shadow-lg overflow-hidden hover:scale-105 transition"
          >
            <img src={item.image} className="w-full h-40 object-cover" alt="event" />
            <h2 className="text-center p-4 font-semibold">{item.name}</h2>
          </div>
        ))}
      </div>
      <button
  onClick={() => router.push("/saved")}
  className="mt-4 bg-white/40 backdrop-blur-md px-4 py-2 rounded-xl shadow"
>
  View Saved Checklist 📂
</button>
    </div>
  );
}