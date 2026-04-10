"use client";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { useRouter } from "next/navigation";
import BackButton from "../components/BackButton";
import { supabase } from "../../lib/supabaseClient";
export default function Organizer() {
  const params = useSearchParams();
  const event = params.get("event");
  const router = useRouter();

  const [budget, setBudget] = useState("");
  const [people, setPeople] = useState("");
  const [items, setItems] = useState<string[]>([]);

  const data: any = {

 "Birthday Party": {
Low: [
  "Cake","Candles","Birthday dress","Simple decorations (balloons)","Homemade snacks","Chips & biscuits","Juice/soft drinks","Paper plates & cups","Disposable spoons/napkins","Small table for cake cutting",
  "Basic music (phone/speaker)","Family/few friends gathering","Dustbins & garbage bags"
],
Medium: [
  "Theme-based cake", "Printed/digital invitations", "Backdrop decoration", "Balloon & curtain decoration", "Fairy lights", "Flower bouquets", "Proper table setup", "Seating arrangements (chairs)", "Snacks + drinks (variety)", 
  "Ordered food/simple catering", "Return gifts", "Party games", "Chocolates", "Music system", "Basic photography", "Extra outfits", "Water & serving setup","Power backup (basic)"
],
High: [
  "Customized/theme cake (premium)","Event decorator","Venue booking","Full theme decoration","Catering (full menu)","DJ/music system","Professional photographer & videographer","Photobooth setup","Premium seating arrangements",
  "Designer outfits","Invitation cards/boxes","Customized return gifts","Magician/clown/entertainment","Dance performances","Anchor/host","LED lighting setup","Security ","Event management team","Valet parking", "Full power backup"
]
    },

 "Wedding": {
Low: [
  "Venue (home/temple/community hall)", "Priest", "Pooja items (kumkum, turmeric, rice, etc.)", "Kalash & ritual items", "Traditional outfits (bride & groom)", "Basic jewellery", "Flowers (simple garlands)", "Simple mandap setup",
   "Basic decorations", "Floor mats / simple seating",  "Close family gathering", "Homemade/simple food", "Drinking water", "Basic utensils/serving items", "Simple invitation (verbal/digital)", "Basic photography (mobile/local)", 
   "Cleaning & setup", "Dustbins & hygiene items"
],
Medium: [
  "Booked venue (hall/lawn)","Seating arrangements (chairs, stage)","Mandap decoration (floral/basic theme)", "Pooja items (kumkum, turmeric, rice, etc.)", "Kalash & ritual items","Food catering (meal + snacks)","Makeup artist","Outfits (multiple functions)",
  "Jewellery (enhanced sets)","Invitation cards (printed)","Photography & videography","Music system/DJ","Return gifts","Flower decorations","Entrance decoration","Lighting setup","Guest accommodation (basic)","Transportation (basic)","Mehendi/haldi setup (simple)",
  "Water & service staff","Power backup (basic)", "reception setup",
],
High: [
 "Wedding planner","Premium venue (resort/destination)","Designer mandap & stage","Grand themed decoration","Extensive floral decor (premium flowers)", "Pooja items (kumkum, turmeric, rice, etc.)", "Kalash & ritual items","Designer outfits (multiple events)","Premium jewellery sets", 
 "Luxury catering (multi-cuisine)", "Live food counters & dessert stations","Invitation boxes (customized)","Professional photography & videography","Drone shoot", "Pre-wedding shoot", "Live band/DJ/entertainment","LED screens & special lighting","Guest accommodation (hotels/resorts)",
 "Transportation & logistics management","Event coordination team","Mehendi, haldi, sangeet (full setups)","Premium return gifts","Valet parking","Full power backup","House decoration (before/after wedding)"
]
    },


    "Pooja": {
Low: [
  "Pooja items (kumkum, turmeric, rice, sandalwood)","Kalash (coconut + mango leaves)","Diya (lamp) with oil/ghee", "Agarbatti, camphor", "Flowers (loose/simple garlands)","Fruits","Betel leaves & nuts","Milk / water for rituals","Simple rangoli", "Small pooja table", "Floor mats / simple seating","Priest",
  "Homemade prasad","Basic utensils (plates, bowls, spoons)","Drinking water", "Cleaning before & after","Dustbins & garbage bags",
],
Medium: [
  "Mandap (small)","pooja items(kalash, kumkum, turmeric, rice, diyas, agarbati, camphor, fruits, betel leaves and nuts )","Flower decorations (garlands, backdrop)","flowers for pooja (jasmine, roses, marigold)","Decorative rangoli","Chairs & proper seating","Carpet/mats","Fans/coolers","Sound system (music/mic)",
  "Simple catering (meal/snacks)", "Tea/coffee",  "Disposable or steel serving items","Return gifts (sweets, small items)", "Outfits (traditional wear)","Priest + assistant","Basic photography","Entrance decoration","Extra lighting","Water cans", "Power backup (basic)","Drinking water", "Cleaning before & after",
  "Dustbins & garbage bags","Handwash/napkins"
],
High: [
  "Grand themed decoration", "Designer mandap", "pooja items(kalash, kumkum, turmeric, rice, diyas, agarbati, camphor, fruits, betel leaves and nuts )","Extensive floral decor (roses, orchids)", "LED/fairy lighting setup", "Stage setup", "Premium seating (sofas/chairs)","AC/cooling arrangements","Large-scale catering (multi-course)",
   "Live food counters", "Dessert & sweets stall", "Welcome drinks", "Priest team (multiple)","Elaborate pooja/havan setup","Professional photography & videography", "Live streaming", "LED screens", "Event management team", 
   "Music/live devotional performance", "Designer outfits","Premium return gifts","Vehicle parking","Full power backup"
]
},


    "Housewarming": {
Low: ["Kalash (coconut + mango leaves)", "Turmeric, kumkum, sandalwood","Rice, betel leaves, betel nuts","Agarbatti, camphor","Diya  with oil and  ghee","Flowers (loose/simple garlands)","Fruits","Milk", 
   "Navadhanya ", "Basic havan items","Small pooja table","Simple rangoli","Mango leaf toran","Floor mats / simple seating","Priest", "Homemade prasadam","Drinking water", "Dustbins & garbage bags", "Handwash/napkins/tissues","Water cans"
    ],
Medium: [
  "Decorative kalash","Proper havan setup","Pooja thali set","Mandap (small)","Flower garlands (marigold, jasmine, roses)","Balloon + basic decoration","Entrance arch","Colored rangoli","Chairs for guests","Carpet/mats","Fans/coolers","milk",
  "Simple catering (meal)","Tea/coffee/snacks","Disposable plates/glasses","Sound system (mic + speaker)", "Basic photography","Return gifts (small)","Priest + assistant",  "Extension boards",
  "Power backup", "Dustbins & garbage bags", "Handwash/napkins/tissues","Water cans","First aid kit","Parking arrangement","Backup pooja items","Gas stove & utensils","Cleaning before & after"
],
High: ["Priest team (multiple)","Elaborate homam setup","Grand floral decoration","Designer mandap","LED/fairy lighting","Entrance gate decor","Customized name board","Themed rangoli","Premium seating (sofas/chairs)","AC/cooling setup","Tent/shamiana",
  "Large catering (multi-course)", "Live food counters","Dessert stations","Welcome drinks","Professional photography & videography","Live streaming setup", "LED screens", "Event planner",  "Music system / live music", "Valet parking", "Premium return gifts",
  "cleaning before and after"
 ],
    },


    "Get Together": {
Low: [
  "Homemade food", "Snacks", "Drinks (juice/soft drinks)", "Chips & biscuits", "Basic music (phone/speaker)", "Board games", "Cards/indoor games", "Floor seating (mats)", "Simple lighting", "Paper plates & cups", "Napkins/tissues", 
  "Casual setup","Dustbins & garbage bags"
],

Medium: [
  "Ordered/Prepared food","Desserts","Variety snacks & drinks","Proper seating (chairs/sofas)","Blankets & pillows (cozy setup)","Fairy lights/decor lights","Speaker/music system","Group games",
  "LED projector/movie setup","Bonfire (if outdoor)","Themed casual decor","Water & serving setup","photography cameras","Power backup (basic)"
],

High: [
  "Venue booking (cafe/resort/outdoor space)","Full catering","Themed setup/decor","DJ/music system","Live entertainment (singer/games host)","Professional photography & videography",
  "Host/anchor","Premium seating/lounge setup","Lighting setup (LED/fairy/theme)","Customized invitations","Return goodies","Security ","Event management team","Valet parking","Full power backup"
]
    },


    "Corporate Workshop": {
Low: [
  "Meeting room", "Basic seating (chairs/table)", "Whiteboard/marker board", "Markers & eraser",  "Notepads & pens", "Basic refreshments tea/coffee)",
   "Drinking water", "Laptop/PC", "Basic internet access", "Extension boards"
],

Medium: [
  "Projector", "Screen", "Sound system (mic/speakers)", "Snacks & beverages", "Stationery kits", "Printed materials/documents", "Guest speaker", "Presentation setup",
   "Conference table setup", "Better seating arrangements", "Wi-Fi (stable/high-speed)", "Basic video conferencing", "Branding materials (standees/banners)", "Photography (basic)",
   "Power backup (basic)"
],

High: [
   "Conference hall", "Advanced AV setup", "LED screens/displays", "Full catering (meals + snacks)", "Professional trainers/speakers","Certificates","Live streaming/webinar setup",
   "Recording setup", "Simultaneous translation (if needed)","Event management team","Premium seating setup","Corporate branding (custom setup)","Delegate kits (folders, goodies)",
   "Registration desk setup","Security arrangements", "Valet parking", "Full power backup"
]
    }
  };

  const generate = () => {
    if (event && budget) {
      setItems(data[event]?.[budget] || []);
    }
  };
  const username = localStorage.getItem("username") || "Guest";
  const saveChecklist = async () => {
  if (!event || items.length === 0) {
    alert("Generate checklist first!");
    return;
  }

  const { error } = await supabase.from("checklists").insert([
    {
      username: username, // we will improve later
      event: event,
      role: "Organizer",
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


  return (
   <div className="min-h-screen bg-gradient-to-br from-purple-200 via-purple-300 to-pink-200 p-6 relative">
      <h1 className="text-3xl font-bold text-center mb-6">
        {event} - Organizer 🎯
      </h1>
 <BackButton />
      <div className="flex flex-col items-center gap-4">
        <select onChange={(e) => setBudget(e.target.value)} className="p-2 border rounded">
          <option>Select Budget</option>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <input
          type="number"
          placeholder="Number of people"
          className="p-2 border rounded"
          onChange={(e) => setPeople(e.target.value)}
        />
        <button
    onClick={generate}
    className="bg-white/40 backdrop-blur-md text-black px-4 py-2 rounded-xl shadow hover:bg-white/60 transition"
  >
    Generate Checklist
  </button>

  
     <div className="mt-6 max-w-xl mx-auto bg-white/30 backdrop-blur-lg border border-white/20 p-6 rounded-2xl shadow-lg">

  {/* If no items */}
  {items.length === 0 && (
    <p className="text-center text-gray-700">
      No checklist generated yet. Select options and click Generate.
    </p>
  )}

  {/* If items exist */}
  <ul>
    {items.map((item, i) => (
      <li key={i}>✅ {item}</li>
    ))}
  </ul>

  {/* Show button only if items exist */}
  {items.length > 0 && (
    <button
      onClick={saveChecklist}
     className="bg-white/40 backdrop-blur-md text-black px-4 py-2 rounded-xl shadow hover:bg-white/60 transition"
    >
      Save Checklist 💾
    </button>
  )}
</div>
</div>
</div>
  );
}