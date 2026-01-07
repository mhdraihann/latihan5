export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="mx-auto w-full max-w-screen-xl p-6 lg:py-10">
        {/* Top */}
        <div className="md:flex md:items-start md:justify-between">
          {/* Brand */}
          <div className="mb-8 md:mb-0">
            <a href="#" className="flex items-center gap-2">
              <span className="text-2xl font-bold tracking-wide text-white">
                System Perbaikan
              </span>
            </a>

            <p className="mt-3 max-w-sm text-sm text-gray-400">
              Sistem Manajemen Pemeliharaan Terkomputerisasi untuk efisiensi,
              ketepatan, dan keandalan mesin industri Anda.
            </p>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 sm:gap-12">
            {/* Fitur */}
            <div>
              <h2 className="mb-4 text-sm font-semibold uppercase text-white">
                Fitur
              </h2>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="transition hover:text-white">
                    Monitoring Mesin
                  </a>
                </li>
                <li>
                  <a href="#" className="transition hover:text-white">
                    Jadwal Maintenance
                  </a>
                </li>
                <li>
                  <a href="#" className="transition hover:text-white">
                    Laporan
                  </a>
                </li>
              </ul>
            </div>

            {/* Bantuan */}
            <div>
              <h2 className="mb-4 text-sm font-semibold uppercase text-white">
                Bantuan
              </h2>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="transition hover:text-white">
                    Pusat Bantuan
                  </a>
                </li>
                <li>
                  <a href="#" className="transition hover:text-white">
                    FAQ
                  </a>
                </li>
                <li>
                  <a href="#" className="transition hover:text-white">
                    Kontak
                  </a>
                </li>
              </ul>
            </div>

            {/* Sosial */}
            <div>
              <h2 className="mb-4 text-sm font-semibold uppercase text-white">
                Sosial
              </h2>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="transition hover:text-white">
                    Facebook
                  </a>
                </li>
                <li>
                  <a href="#" className="transition hover:text-white">
                    Instagram
                  </a>
                </li>
                <li>
                  <a href="#" className="transition hover:text-white">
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
            © 2025{" "}
            <a href="#" className="hover:underline">
               System™
            </a>
            . All Rights Reserved.
          </span>

          <span className="mt-4 text-xs text-gray-400 sm:mt-0">
            Made with for Smart Industry
          </span>
        </div>
      </div>
    </footer>
  );
}
