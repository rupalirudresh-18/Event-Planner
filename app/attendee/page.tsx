"use client";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import BackButton from "../components/BackButton";
import { supabase } from "../../lib/supabaseClient";

export default function Attendee() {
  const params = useSearchParams();
  const event = params.get("event");
  const router = useRouter();
const username = localStorage.getItem("username") || "Guest";
  const saveChecklist = async () => {
  if (!event || items.length === 0) {
    alert("No checklist to save!");
    return;
  }

  const { error } = await supabase.from("checklists").insert([
    {
      username: username,
      event: event,
      role: "Attendee",
      items: items,
    },
  ]);

  if (error) {
    console.error(error);
    alert("Error saving checklist ❌");
  } else {
    alert("Checklist saved to database ✅");
  }
};
  const [items, setItems] = useState<string[]>([]);

  const data: any = {
    "Birthday Party": ["Gift","Greeting card","Chocolates","Flowers/bouquet","Casual/party wear","Comfortable footwear","Light accessories","Phone","Charger/power bank","Wallet",
      "Handkerchief/tissues","Small personal items (makeup/comb)","Water bottle (optional)","Return gift space (bag)"
],

"Wedding": [
  "Gift (cash/gift item)", "Envelope/shagun cover", "Bouquet", "Traditional wear", "Jewellery/accessories", "Footwear (ethnic/formal)", "Makeup & grooming items", "Phone",
   "Charger/power bank", "Wallet", "ID proof (if needed)", "Perfume/deodorant", "Handkerchief/tissues", "Extra outfit (for multi-events)", "Travel bag (if staying)","Return gift space"
],

"Pooja": [
    "Traditional attire", "Dupatta/shawl", "Simple footwear", "Phone", "Wallet", "Small offering items (flowers etc.,)",
     "Handkerchief/tissues", "Minimal accessories","Return prasad container(optional)"
],

"Housewarming": [
  "Gift (home utility/decor item)","Sweets","Flowers/bouquet","Traditional/casual attire","Comfortable footwear","Phone","Wallet",
  "Small bag","Handkerchief/tissues","Return gift space","Optional decor gift(plants, idols)"
],

"Get Together": [ "Snacks, Desserts & Drinks (optional)", "Casual wear", "Comfortable footwear", "Board/card games (optional)", 
  "Phone", "Charger/power bank", "Wallet", "Light jacket (if needed)", "Personal items", "Small bag"
],

"Corporate Workshop": ["Notebook","Pen","Laptop","Charger","ID card","Formal wear","Formal footwear","Documents/files","Phone",
  "Business cards","Water bottle","Personal planner","Wallet", "Basic grooming items"
]
  };

  useEffect(() => {
    if (event) {
      setItems(data[event] || []);
    }
  }, [event]);


  return (
    <div className="min-h-screen bg-gradient-to-r from-pink-300 to-pink-200 p-6 relative">
         <BackButton />
      <h1 className="text-3xl font-bold text-center mb-6">
        {event} - Attendee 🎉
      </h1>
      
      <div className="max-w-xl mx-auto bg-white/30 backdrop-blur-lg border border-white/20 p-6 rounded-2xl shadow-lg">

  {/* Empty message */}
  {items.length === 0 && (
    <p className="text-center text-gray-700">
      No checklist available.
    </p>
  )}

  {/* Checklist */}
  <ul>
    {items.map((item, i) => (
      <li key={i}>✅ {item}</li>
    ))}
  </ul>

  {/* Save button only when items exist */}
  {items.length > 0 && (
    <button
      onClick={saveChecklist}
      className="mt-4 bg-green-500 text-white px-4 py-2 rounded-xl shadow hover:bg-green-600 transition"
    >
      Save Checklist 💾
    </button>
  )}

</div>
    </div>
  );
}