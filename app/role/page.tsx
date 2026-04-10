"use client";
import { useSearchParams, useRouter } from "next/navigation";
import BackButton from "../components/BackButton";
export default function Role() {
  const router = useRouter();
  const params = useSearchParams();
  const event = params.get("event");

  const handleSelect = (role: string) => {
    if (role === "Organizer") {
      router.push(`/organizer?event=${event}`);
    } else {
      router.push(`/attendee?event=${event}`);
    }
  };

  return (
    <div className="h-screen flex flex-col items-center justify-center bg-gradient-to-br from-purple-300 to to-blue-300 relative">
       <BackButton />
       <h1 className="text-4xl font-extrabold text-white mb-4 drop-shadow-lg">
        {event} 🎉
      </h1>

      <h2 className="text-xl mb-6 text-white/90"> </h2>

      <div className="flex gap-6">
        {/* Organizer Card */}
        <div
          onClick={() => handleSelect("Organizer")}
          className="cursor-pointer bg-white/30 backdrop-blur-lg border border-white/20 p-6 rounded-2xl shadow-lg hover:scale-105 transition text-center"
        >
          <h3 className="text-xl font-semibold">Organizer 🎯</h3>
          <p className="text-sm mt-2">Plan and manage the event</p>
        </div>

        {/* Attendee Card */}
        <div
          onClick={() => handleSelect("Attendee")}
          className="cursor-pointer bg-white/30 backdrop-blur-lg border border-white/20 p-6 rounded-2xl shadow-lg hover:scale-105 transition text-center"
        >
          <h3 className="text-xl font-semibold">Attendee 🎉</h3>
          <p className="text-sm mt-2">Just attend and enjoy</p>
        </div>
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