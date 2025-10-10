import Card from "./components/card";

export default function Home() {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-6 py-12">

      {/* Judul Halaman */}
      <h1 className="text-4xl sm:text-5xl font-extrabold text-center leading-tight bg-gradient-to-r from-green-700 via-emerald-600 to-blue-700 text-transparent bg-clip-text">
        Selamat Datang di <span className="bg-gradient-to-r from-green-700 via-emerald-600 to-blue-700 text-transparent bg-clip-text">Web Kami</span>
      </h1>

      {/* Deskripsi */}
      <p className="mt-4 text-lg text-center text-gray-600 max-w-2xl">
        Kami menghadirkan pengalaman digital yang lebih baik, dengan informasi, layanan, dan fitur menarik untuk Anda.
      </p>

      {/* Tombol Aksi */}
      <div className="mt-8 flex flex-wrap gap-4 justify-center">
        <a
          href="#fitur"
          className="px-6 py-3 rounded-full bg-blue-600 text-white text-base font-medium hover:bg-blue-700 transition"
        >
          Jelajahi Fitur
        </a>
        <a
          href="/about"
          className="px-6 py-3 rounded-full border border-blue-600 text-blue-600 text-base font-medium hover:bg-blue-50 transition"
        >
          Tentang Kami
        </a>
      </div>

    </div>
  );
}
