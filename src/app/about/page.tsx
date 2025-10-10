import Card from "../components/card";
import Link from "next/link";

export default function About() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 gap-6">
      
      {/* Card */}
      <Card />

      {/* Tombol Kembali */}
      <Link href="/">
        <button className="px-5 py-2 bg-gray-200 text-gray-700 font-medium rounded-lg hover:bg-gray-300 transition">
          Kembali
        </button>
      </Link>

    </div>
  );
}
