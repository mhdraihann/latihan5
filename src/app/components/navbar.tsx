export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-green-700 via-emerald-600 to-blue-700 shadow-lg">
      <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
        {/* Logo */}
        <a href="#" className="flex items-center space-x-3">
          <span className="self-center text-2xl font-extrabold text-white tracking-wide drop-shadow">
            CMMS System
          </span>
        </a>

        {/* Mobile Toggle */}
        <button
          data-collapse-toggle="mega-menu"
          type="button"
          className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-white rounded-lg md:hidden hover:bg-green-800 focus:outline-none focus:ring-2 focus:ring-green-400"
          aria-controls="mega-menu"
          aria-expanded="false"
        >
          <span className="sr-only">Open main menu</span>
          <svg
            className="w-6 h-6"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 17 14"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M1 1h15M1 7h15M1 13h15"
            />
          </svg>
        </button>

        {/* Menu Items */}
        <div id="mega-menu" className="hidden md:flex md:items-center md:space-x-8">
          <ul className="flex flex-col md:flex-row md:space-x-8 mt-4 md:mt-0 text-sm font-medium">
            <li>
              <a
                href="#"
                className="block py-2 px-3 text-white rounded hover:bg-white hover:text-green-700 transition duration-300"
              >
                Dashboard
              </a>
            </li>

            <li className="relative group">
              <button className="flex items-center py-2 px-3 text-white rounded hover:bg-white hover:text-green-700 transition duration-300">
                Assets
                <svg
                  className="w-4 h-4 ml-2"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 10 6"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="m1 1 4 4 4-4"
                  />
                </svg>
              </button>
              <div className="absolute left-0 hidden group-hover:block bg-white text-gray-700 rounded-lg shadow-lg w-44 mt-2">
                <a href="#" className="block px-4 py-2 hover:bg-green-100">Mesin</a>
                <a href="#" className="block px-4 py-2 hover:bg-green-100">Gedung</a>
                <a href="#" className="block px-4 py-2 hover:bg-green-100">Kendaraan</a>
              </div>
            </li>

            <li>
              <a
                href="/detail"  // <-- link menuju halaman Detail
                className="block py-2 px-3 text-white rounded hover:bg-white hover:text-green-700 transition duration-300"
              >
                Work Orders
              </a>
            </li>

            <li>
              <a
                href="#"
                className="block py-2 px-3 text-white rounded hover:bg-white hover:text-green-700 transition duration-300"
              >
                Reports
              </a>
            </li>

            <li>
              <a
                href="#"
                className="block py-2 px-3 text-white rounded hover:bg-white hover:text-green-700 transition duration-300"
              >
                Settings
              </a>
            </li>
          </ul>

          {/* Search Bar */}
          <div className="relative ml-4">
            <input
              type="text"
              placeholder="Cari aset/WO..."
              className="pl-3 pr-10 py-2 rounded-lg text-sm border focus:outline-none focus:ring-2 focus:ring-green-400"
            />
            <svg
              className="absolute right-3 top-2.5 w-4 h-4 text-gray-400"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M9 17a8 8 0 100-16 8 8 0 000 16z" />
            </svg>
          </div>

          {/* Login/Logout */}
          <a
            href="#"
            className="ml-6 inline-flex items-center px-5 py-2 text-sm font-semibold text-green-700 bg-white rounded-full shadow-md hover:shadow-lg hover:scale-105 transition-transform duration-300"
          >
            Login
          </a>
        </div>
      </div>
    </nav>
  );
}
