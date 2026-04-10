"use client";
import { useRouter } from "next/navigation";

export default function BackButton() {
  const router = useRouter();

  return (
    <div className="absolute top-4 left-4 flex gap-2">
      <button
        onClick={() => router.back()}
        className="bg-white px-3 py-1 rounded shadow hover:bg-gray-100"
      >
        ← Back
      </button>

      <button
        onClick={() => router.push("/occasion")}
        className="bg-white px-3 py-1 rounded shadow hover:bg-gray-100"
      >
        🏠 Home
      </button>
    </div>
  );
}