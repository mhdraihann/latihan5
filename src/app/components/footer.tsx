export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="mx-auto w-full max-w-screen-xl p-6 lg:py-10">
        {/* Top */}
        <div className="md:flex md:justify-between md:items-start">
          {/* Brand */}
          <div className="mb-8 md:mb-0">
            <a href="#" className="flex items-center gap-2">
              <span className="self-center text-2xl font-bold text-white tracking-wide">
                CMMS System
              </span>
            </a>
            <p className="mt-3 max-w-sm text-gray-400 text-sm">
              Sistem Manajemen Pemeliharaan Terkomputerisasi untuk efisiensi,
              ketepatan, dan keandalan mesin industri Anda.
            </p>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 sm:gap-12">
            <div>
              <h2 className="mb-4 text-sm font-semibold uppercase text-white">
                Fitur
              </h2>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-white transition">
                    Monitoring Mesin
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Jadwal Maintenance
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Laporan
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h2 className="mb-4 text-sm font-semibold uppercase text-white">
                Bantuan
              </h2>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-white transition">
                    Pusat Bantuan
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    FAQ
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Kontak
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h2 className="mb-4 text-sm font-semibold uppercase text-white">
                Sosial
              </h2>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-white transition">
                    Facebook
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Instagram
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    LinkedIn
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Divider */}
        <hr className="my-8 border-gray-700" />

        {/* Bottom */}
        <div className="sm:flex sm:items-center sm:justify-between">
          <span className="text-xs text-gray-400 sm:text-sm">
            © 2025 <a href="#" className="hover:underline">CMMS System™</a>. All
            Rights Reserved.
          </span>
          <div className="mt-4 sm:mt-0 text-xs text-gray-400">
            Made with ❤️ for Smart Industry
          </div>
        </div>
      </div>
    </footer>
  );
}
