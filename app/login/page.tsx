"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Login() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
  if (name.trim() !== "") {
    localStorage.setItem("username", name); // ✅ ADD THIS
    router.push("/occasion");
  }
};

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-purple-300 via-pink-300 to-blue-200">

      <div className="bg-white/30 backdrop-blur-lg border border-white/20 p-8 rounded-2xl shadow-lg text-center w-80">

        <h1 className="text-3xl font-extrabold text-white mb-6 drop-shadow-lg">
          Welcome 🎉
        </h1>

        <input
          type="text"
          placeholder="Enter your name"
          className="border border-white/30 bg-white/40 backdrop-blur-md p-2 w-full mb-3 rounded text-black placeholder-gray-700"
          onChange={(e) => {
            setName(e.target.value);
            setError(""); // clear error while typing
          }}
        />

        {/* Error Message */}
        {error && (
          <p className="text-red-500 text-sm mb-3">{error}</p>
        )}

        <button
          onClick={handleLogin}
          className="bg-white/40 backdrop-blur-md text-black px-4 py-2 rounded-xl shadow hover:bg-white/60 transition w-full"
        >
          Continue 🚀
        </button>

      </div>
    </div>
  );
}