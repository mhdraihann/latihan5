export default function Card() {
  return (
    <>
      <div className="max-w-sm mx-auto mt-12 mb-16 bg-white border border-gray-200 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 dark:bg-gray-800 dark:border-gray-700">
        
        {/* Gambar */}
        <img
          className="w-full h-44 object-cover rounded-t-xl"
          src="https://images.pexels.com/photos/256417/pexels-photo-256417.jpeg"
          alt="Mesin Industri"
        />

        {/* Konten */}
        <div className="p-5">
          <h5 className="mb-2 text-lg font-bold tracking-tight text-gray-900 dark:text-white">
            Mesin Produksi A-12
          </h5>
          <p className="mb-4 text-sm text-gray-600 dark:text-gray-300">
            Mesin utama di Plant 1 untuk produksi komponen. Terjadwal maintenance rutin setiap bulan.
          </p>

          {/* Tombol */}
          <div className="flex justify-between">
            <a
              href="/detail"
              className="px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-lg hover:bg-green-700 transition"
            >
              Detail
            </a>
            <a
              href="#"
              className="px-4 py-2 text-sm font-medium text-green-600 border border-green-600 rounded-lg hover:bg-green-50 dark:hover:bg-green-700 dark:hover:text-white transition"
            >
              Buat WO
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
