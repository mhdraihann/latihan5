import Link from "next/link";

export default function Detail() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6 py-12">
      <div className="max-w-lg w-full bg-white rounded-xl shadow-md p-6">

        {/* Judul */}
        <h1 className="text-2xl font-bold text-gray-900 mb-4">
          Detail Mesin Produksi A-12
        </h1>

        {/* Gambar */}
        <img
          src="https://images.pexels.com/photos/256417/pexels-photo-256417.jpeg"
          alt="Mesin Produksi"
          className="w-full h-48 object-cover rounded-lg mb-4"
        />

        {/* Info Mesin */}
        <div className="space-y-2 text-gray-700">
          <p><span className="font-semibold">Lokasi:</span> Plant 1</p>
          <p><span className="font-semibold">Status:</span> Aktif</p>
          <p><span className="font-semibold">Jadwal Maintenance:</span> Setiap 1 bulan</p>
        </div>

        {/* Tombol Aksi */}
        <div className="mt-6 flex gap-4">
          <button className="flex-1 px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition">
            Edit
          </button>
          <Link href="/about">
            <button className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-100 transition">
              Kembali
            </button>
          </Link>
        </div>

      </div>
    </div>
  );
}
