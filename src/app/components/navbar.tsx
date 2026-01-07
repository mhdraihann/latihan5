export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-green-700 via-emerald-600 to-blue-700 shadow-lg">
      <div className="mx-auto flex max-w-screen-xl flex-wrap items-center justify-between p-4">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3">
          <span className="text-2xl font-extrabold tracking-wide text-white drop-shadow">
            CMMS System
          </span>
        </a>

        {/* Mobile Toggle */}
        <button
          type="button"
          data-collapse-toggle="mega-menu"
          aria-controls="mega-menu"
          aria-expanded="false"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg p-2 text-sm text-white hover:bg-green-800 focus:outline-none focus:ring-2 focus:ring-green-400 md:hidden"
        >
          <span className="sr-only">Open main menu</span>
          <svg
            className="h-6 w-6"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 17 14"
            aria-hidden="true"
          >
            <path
              d="M1 1h15M1 7h15M1 13h15"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            />
          </svg>
        </button>

        {/* Menu Items */}
        <div
          id="mega-menu"
          className="hidden items-center md:flex md:space-x-8"
        >
          <ul className="mt-4 flex flex-col text-sm font-medium md:mt-0 md:flex-row md:space-x-8">
            <li>
              <a
                href="#"
                className="block rounded px-3 py-2 text-white transition hover:bg-white hover:text-green-700"
              >
                Dashboard
              </a>
            </li>

            {/* Assets Dropdown */}
            <li className="group relative">
              <button
                type="button"
                className="flex items-center rounded px-3 py-2 text-white transition hover:bg-white hover:text-green-700"
              >
                Assets
                <svg
                  className="ml-2 h-4 w-4"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 10 6"
                  aria-hidden="true"
                >
                  <path
                    d="m1 1 4 4 4-4"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  />
                </svg>
              </button>

              <div className="absolute left-0 mt-2 hidden w-44 rounded-lg bg-white text-gray-700 shadow-lg group-hover:block">
                <a href="#" className="block px-4 py-2 hover:bg-green-100">
                  Mesin
                </a>
                <a href="#" className="block px-4 py-2 hover:bg-green-100">
                  Gedung
                </a>
                <a href="#" className="block px-4 py-2 hover:bg-green-100">
                  Kendaraan
                </a>
              </div>
            </li>

            <li>
              <a
                href="/detail"
                className="block rounded px-3 py-2 text-white transition hover:bg-white hover:text-green-700"
              >
                Work Orders
              </a>
            </li>

            <li>
              <a
                href="#"
                className="block rounded px-3 py-2 text-white transition hover:bg-white hover:text-green-700"
              >
                Reports
              </a>
            </li>

            <li>
              <a
                href="#"
                className="block rounded px-3 py-2 text-white transition hover:bg-white hover:text-green-700"
              >
                Settings
              </a>
            </li>
          </ul>

          {/* Search */}
          <div className="relative ml-4">
            <input
              type="text"
              placeholder="Cari aset/WO..."
              className="rounded-lg border py-2 pl-3 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
            />
            <svg
              className="absolute right-3 top-2.5 h-4 w-4 text-gray-400"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                d="M21 21l-4.35-4.35M9 17a8 8 0 100-16 8 8 0 000 16z"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
              />
            </svg>
          </div>

          {/* Login */}
          <a
            href="#"
            className="ml-6 inline-flex items-center rounded-full bg-white px-5 py-2 text-sm font-semibold text-green-700 shadow-md transition-transform duration-300 hover:scale-105 hover:shadow-lg"
          >
            Login
          </a>
        </div>
      </div>
    </nav>
  );
}
