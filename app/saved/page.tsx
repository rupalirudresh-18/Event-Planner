"use client";

import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabaseClient";

export default function Saved() {
  const [data, setData] = useState<any[]>([]);
  const [checkedItems, setCheckedItems] = useState<{ [key: string]: boolean }>({});

  useEffect(() => {
    const fetchChecklists = async () => {
      const [username, setUsername] = useState("Guest");

useEffect(() => {
  const storedUser = localStorage.getItem("username");
  if (storedUser) {
    setUsername(storedUser);
  }
}, []);
      const { data, error } = await supabase
  .from("checklists")
  .select("*")
  .eq("username", username) 
  .order("created_at", { ascending: false });

      if (error) {
        console.error("Supabase Error:", error);
        alert(error.message);
      } else {
        setData(data);
      }
    };

    fetchChecklists();
  }, []);

  const deleteChecklist = async (id: string) => {
    const { error } = await supabase
      .from("checklists")
      .delete()
      .eq("id", id);

    if (error) {
      alert("Error deleting ❌");
    } else {
      alert("Deleted ✅");
      setData((prev) => prev.filter((item) => item.id !== id));
    }
  };

  // ✅ Checkbox toggle function
  const toggleItem = (key: string) => {
    setCheckedItems((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-300 to-purple-200 p-6">
      <h1 className="text-3xl font-bold text-center text-white mb-6">
        Saved Checklists 📂
      </h1>

      {data.length > 0 ? (
        <div className="max-w-xl mx-auto space-y-4">
          {data.map((item) => (
            <div
              key={item.id}
              className="bg-white/30 backdrop-blur-lg p-6 rounded-2xl shadow-lg"
            >
              <h2 className="text-xl font-bold mb-2">
  {item.event} ({item.role})
</h2>

<p className="text-sm text-gray-700 mb-2">
  👤 {item.username}
</p>

              <ul>
                {item.items.map((i: string, idx: number) => {
                  const key = `${item.id}-${idx}`;

                  return (
                    <li key={idx} className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={checkedItems[key] || false}
                        onChange={() => toggleItem(key)}
                      />

                      <span
                        className={
                          checkedItems[key]
                            ? "line-through text-gray-500"
                            : ""
                        }
                      >
                        {i}
                      </span>
                    </li>
                  );
                })}
              </ul>

              {/* ✅ DELETE BUTTON */}
              <button
                onClick={() => deleteChecklist(item.id)}
                className="mt-4 bg-red-500 text-white px-4 py-2 rounded-xl hover:bg-red-600 transition"
              >
                Delete 🗑️
              </button>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-white">
          No saved checklist yet 😢
        </p>
      )}
    </div>
  );
}