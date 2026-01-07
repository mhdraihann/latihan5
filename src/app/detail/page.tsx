import Link from "next/link";

export default function Detail() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6 py-12">
      <div className="max-w-lg w-full bg-white rounded-xl shadow-md p-6">
        {/* Judul */}
        <h1 className="mb-4 text-2xl font-bold text-gray-900">
          Detail Work Order WO-1023
        </h1>

        {/* Ilustrasi */}
        <img
          src="https://images.pexels.com/photos/3862618/pexels-photo-3862618.jpeg"
          alt="Maintenance Mesin"
          className="mb-4 h-48 w-full rounded-lg object-cover"
        />

        {/* Info WO */}
        <div className="space-y-2 text-gray-700">
          <p>
            <span className="font-semibold">Aset:</span> Mesin Produksi A-12
          </p>
          <p>
            <span className="font-semibold">Jenis Pekerjaan:</span> Preventive Maintenance
          </p>
          <p>
            <span className="font-semibold">Prioritas:</span> Tinggi
          </p>
          <p>
            <span className="font-semibold">Status:</span> Dalam Proses
          </p>
          <p>
            <span className="font-semibold">Teknisi:</span> Ahmad Fauzi
          </p>
          <p>
            <span className="font-semibold">Tanggal:</span> 12 Januari 2025
          </p>
        </div>

        {/* Tombol Aksi */}
        <div className="mt-6 flex gap-4">
          <button className="flex-1 rounded-lg bg-green-600 px-4 py-2 font-medium text-white transition hover:bg-green-700">
            Selesaikan WO
          </button>

          <Link href="/">
            <button className="flex-1 rounded-lg border border-gray-300 px-4 py-2 font-medium text-gray-700 transition hover:bg-gray-100">
              Kembali
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
