import { Link } from "react-router-dom";

function CDashboard () {
    return (
        <div className="min-h-screen flex flex-col overflow-x-hidden">
        {
            <>
  <header className="sticky top-0 z-50 w-full border-b border-gray-200 dark:border-gray-800 bg-white/90 dark:bg-background-dark/90 backdrop-blur-md">
    <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
      <div className="flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <span className="material-symbols-outlined">home_work</span>
        </div>
        <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white hidden sm:block">
          UNN Lodge Finder{" "}
          <span className="text-xs font-normal bg-slate-100 text-slate-500 px-2 py-0.5 rounded ml-2">
            Caretaker
          </span>
        </h1>
      </div>
      <nav className="hidden md:flex items-center gap-6">
        <a
          className="text-sm font-semibold text-primary dark:text-primary transition-colors flex items-center gap-1"
          href="#"
        >
          <span className="material-symbols-outlined text-[18px] filled">
            dashboard
          </span>
          Dashboard
        </a>
        <a
          className="text-sm font-medium text-slate-600 hover:text-primary dark:text-slate-400 dark:hover:text-primary transition-colors flex items-center gap-1"
          href="#"
        >
          <span className="material-symbols-outlined text-[18px]">
            add_business
          </span>
          Add Lodge
        </a>
        <a
          className="text-sm font-medium text-slate-600 hover:text-primary dark:text-slate-400 dark:hover:text-primary transition-colors flex items-center gap-1"
          href="#"
        >
          <span className="material-symbols-outlined text-[18px]">mail</span>
          Messages{" "}
          <span className="flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] text-white">
            3
          </span>
        </a>
      </nav>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 border-r pr-4 border-slate-200 dark:border-slate-700">
          <div className="h-8 w-8 rounded-full bg-slate-200 overflow-hidden border border-slate-300 dark:border-slate-600">
            <img
              alt="User"
              className="h-full w-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBtHeJl4Ghcos0t0x2punZFrj_PpxBcgdD4EVlLUIzemkI1CZW-kB89nI4VlHjmn5nRO7zHCA5cqZY0KSopxtVD44bcqN835idXJN4DW4JUC9tyZ49Ow7Ue9X1bZWwOHYEVci1A4Ozlg45NINyHaZTpJU1HESL5OmlRoDShgVmmd8Sn7yCu7GAQj1h7oY3f-eYoY4Do9_7dOlFcQbC7VZY1F8WDPc54YQClUlbTSaueA8f1XLrwhhlSAan_7M0UpmUz2glnGJtmo9g"
            />
          </div>
          <div className="hidden md:block">
            <p className="text-sm font-medium leading-none">Mr. Okonkwo</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Caretaker
            </p>
          </div>
        </div>
        <Link to="/CLogin">
        <button className="text-slate-500 hover:text-red-500 transition-colors">
          <span className="material-symbols-outlined">logout</span>
        </button>
        </Link>
      </div>
    </div>
  </header>
  <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
          My Lodges
        </h2>
        <p className="text-slate-500 dark:text-slate-400 mt-1">
          Manage your properties, update availability, and view statistics.
        </p>
      </div>
      <Link to="/Listing">
      <button className="flex items-center justify-center gap-2 rounded-lg bg-primary hover:bg-primary-dark text-white px-5 py-2.5 font-medium transition-colors shadow-sm shadow-primary/30">
        <span className="material-symbols-outlined text-[20px]">add</span>
        Post New Lodge
      </button>
      </Link>
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm flex items-center gap-4">
        <div className="h-12 w-12 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 flex items-center justify-center">
          <span className="material-symbols-outlined filled">apartment</span>
        </div>
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
            Total Lodges
          </p>
          <p className="text-2xl font-bold text-slate-900 dark:text-white">4</p>
        </div>
      </div>
      <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm flex items-center gap-4">
        <div className="h-12 w-12 rounded-lg bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 flex items-center justify-center">
          <span className="material-symbols-outlined filled">check_circle</span>
        </div>
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
            Available Rooms
          </p>
          <p className="text-2xl font-bold text-slate-900 dark:text-white">
            12
          </p>
        </div>
      </div>
      <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm flex items-center gap-4">
        <div className="h-12 w-12 rounded-lg bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400 flex items-center justify-center">
          <span className="material-symbols-outlined filled">visibility</span>
        </div>
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
            Total Views
          </p>
          <p className="text-2xl font-bold text-slate-900 dark:text-white">
            1.2k
          </p>
        </div>
      </div>
      <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm flex items-center gap-4">
        <div className="h-12 w-12 rounded-lg bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 flex items-center justify-center">
          <span className="material-symbols-outlined filled">call</span>
        </div>
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
            Inquiries
          </p>
          <p className="text-2xl font-bold text-slate-900 dark:text-white">
            28
          </p>
        </div>
      </div>
    </div>
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 flex flex-col gap-6">
        <div className="flex items-center gap-4 bg-white dark:bg-slate-800 p-3 rounded-lg border border-slate-200 dark:border-slate-700 shadow-sm">
          <div className="relative flex-1">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-[20px]">
              search
            </span>
            <input
              className="w-full pl-10 pr-4 py-2 bg-transparent border-none text-sm focus:ring-0 placeholder:text-slate-400 text-slate-900 dark:text-white"
              placeholder="Search your lodges..."
              type="text"
            />
          </div>
          <div className="h-6 w-px bg-slate-200 dark:bg-slate-700" />
          <select className="bg-transparent border-none text-sm text-slate-600 dark:text-slate-300 focus:ring-0 cursor-pointer">
            <option>All Locations</option>
            <option>Hilltop</option>
            <option>Odenigbo</option>
            <option>Behind Flat</option>
          </select>
        </div>
        <div className="flex flex-col gap-4">
          <div className="group bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4 shadow-sm hover:shadow-md transition-shadow flex flex-col sm:flex-row gap-4 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-green-500" />
            <div className="w-full sm:w-48 h-48 sm:h-auto shrink-0 rounded-lg overflow-hidden relative bg-slate-100">
              <img
                alt="Lodge"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCSoDQ0Vw5cWsnl35-SuskDytD2o1uLy2S-uLuVnt5rhSduDnQYwia9-ksOWD5LKneujk1IpiS_8JCjEpwvw_n3gdtcz2xkUDMBIWVGR9WTR4dBSfJJj3Rmwq1yTK6tAOuzL5p1u5H1VMNNvZVkOfD2-jH6SSVrFv0mK3q9J8x_I7JqZe9YHX8TJsbpn-0aFfzdP6JSsBt6EcMnaXwyQcY7eJc9KlUg_o_c8rjJDvti_N_j1Oo8mIgW68NKJYLFrST9AByFf_Fga6Y"
              />
              <div className="absolute top-2 right-2 bg-green-500 text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                Active
              </div>
            </div>
            <div className="flex-1 flex flex-col">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                    Sunrise Apartments
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px]">
                      location_on
                    </span>
                    Hilltop, Nsukka
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-primary">
                    ₦180,000
                    <span className="text-sm font-normal text-slate-500">
                      /yr
                    </span>
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-y-2 text-sm text-slate-600 dark:text-slate-300 mb-4">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px] text-slate-400">
                    meeting_room
                  </span>
                  <span>3 Rooms Vacant</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px] text-slate-400">
                    update
                  </span>
                  <span>Updated 2 days ago</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px] text-slate-400">
                    visibility
                  </span>
                  <span>245 Views this week</span>
                </div>
              </div>
              <div className="mt-auto flex items-center justify-end gap-2 pt-4 border-t border-slate-100 dark:border-slate-700">
                <button className="flex items-center gap-1 px-3 py-1.5 rounded-md text-sm font-medium text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700 transition-colors">
                  <span className="material-symbols-outlined text-[18px]">
                    edit
                  </span>
                  Edit
                </button>
                <button className="flex items-center gap-1 px-3 py-1.5 rounded-md text-sm font-medium text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700 transition-colors">
                  <span className="material-symbols-outlined text-[18px]">
                    photo_camera
                  </span>
                  Photos
                </button>
                <button className="flex items-center gap-1 px-3 py-1.5 rounded-md text-sm font-medium text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20 transition-colors ml-auto">
                  <span className="material-symbols-outlined text-[18px]">
                    delete
                  </span>
                  Remove
                </button>
              </div>
            </div>
          </div>
          <div className="group bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4 shadow-sm hover:shadow-md transition-shadow flex flex-col sm:flex-row gap-4 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-green-500" />
            <div className="w-full sm:w-48 h-48 sm:h-auto shrink-0 rounded-lg overflow-hidden relative bg-slate-100">
              <img
                alt="Lodge"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_EgwwE8-FxCMYXnh92ICxbmc7ynTdq1eLblfxzJX8bkCduJQiltZbyoXkJqhmVCQaanayx8FUPSTp-GrjW_RoCp37qwlDgwceWMSmDHdauyklb8w35RtjLrr19lOAX1NWCHkAUv1TMndRGLGslfiSEpvfjIzQ5ffTOODKl92tLv5L13YeUtV7aQLeE046pbSRigJBPHzi6keiyXXpI4Pmi-BzgycvJ7xei938vCg4-ti4GBwMw4WrRrP0o9fMpY_f_BhTd3JQ0_U"
              />
              <div className="absolute top-2 right-2 bg-green-500 text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                Active
              </div>
            </div>
            <div className="flex-1 flex flex-col">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                    The Haven Lodge
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px]">
                      location_on
                    </span>
                    Odenigbo, Nsukka
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-primary">
                    ₦120,000
                    <span className="text-sm font-normal text-slate-500">
                      /yr
                    </span>
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-y-2 text-sm text-slate-600 dark:text-slate-300 mb-4">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px] text-slate-400">
                    meeting_room
                  </span>
                  <span>8 Rooms Vacant</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px] text-slate-400">
                    update
                  </span>
                  <span>Updated 5 days ago</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px] text-slate-400">
                    visibility
                  </span>
                  <span>180 Views this week</span>
                </div>
              </div>
              <div className="mt-auto flex items-center justify-end gap-2 pt-4 border-t border-slate-100 dark:border-slate-700">
                <button className="flex items-center gap-1 px-3 py-1.5 rounded-md text-sm font-medium text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700 transition-colors">
                  <span className="material-symbols-outlined text-[18px]">
                    edit
                  </span>
                  Edit
                </button>
                <button className="flex items-center gap-1 px-3 py-1.5 rounded-md text-sm font-medium text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700 transition-colors">
                  <span className="material-symbols-outlined text-[18px]">
                    photo_camera
                  </span>
                  Photos
                </button>
                <button className="flex items-center gap-1 px-3 py-1.5 rounded-md text-sm font-medium text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20 transition-colors ml-auto">
                  <span className="material-symbols-outlined text-[18px]">
                    delete
                  </span>
                  Remove
                </button>
              </div>
            </div>
          </div>
          <div className="group bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4 shadow-sm hover:shadow-md transition-shadow flex flex-col sm:flex-row gap-4 relative overflow-hidden opacity-75 hover:opacity-100">
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-slate-300 dark:bg-slate-600" />
            <div className="w-full sm:w-48 h-48 sm:h-auto shrink-0 rounded-lg overflow-hidden relative bg-slate-100">
              <img
                alt="Lodge"
                className="w-full h-full object-cover grayscale"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDKnhrZJwIXmx0Ku5OZXKjnT5HNX9QUB9C6lh3xhWPacT0e0Cnc6d6EWzzDUHlXtfnFRdf-MANohAGWJiFRUlTGIWSuxVmJ6jO6O7BA5PxkDbDjH_muur5uM57-s6akDfnoR9cFLo-jS4bubdmO7F7QSfX0vGp2_tixKjLrWJZeGcRBRB3vSGh6emhoO9vo0MBIHrkDkq920QOn8Ue-OEQDXCTHCzIWO_H4mQWmxHbUPfqfutSZPQ2C96N3_bN2V4N6I_kCE0Fq6gU"
              />
              <div className="absolute top-2 right-2 bg-slate-600 text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                Full
              </div>
            </div>
            <div className="flex-1 flex flex-col">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                    Green Villa
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px]">
                      location_on
                    </span>
                    Behind Flat
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-slate-500">
                    ₦250,000<span className="text-sm font-normal">/yr</span>
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-y-2 text-sm text-slate-600 dark:text-slate-300 mb-4">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px] text-slate-400">
                    meeting_room
                  </span>
                  <span>0 Rooms Vacant</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px] text-slate-400">
                    update
                  </span>
                  <span>Updated 2 weeks ago</span>
                </div>
              </div>
              <div className="mt-auto flex items-center justify-end gap-2 pt-4 border-t border-slate-100 dark:border-slate-700">
                <button className="flex items-center gap-1 px-3 py-1.5 rounded-md text-sm font-medium text-primary hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors mr-auto">
                  <span className="material-symbols-outlined text-[18px]">
                    publish
                  </span>
                  Mark as Available
                </button>
                <button className="flex items-center gap-1 px-3 py-1.5 rounded-md text-sm font-medium text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700 transition-colors">
                  <span className="material-symbols-outlined text-[18px]">
                    edit
                  </span>
                  Edit
                </button>
                <button className="flex items-center gap-1 px-3 py-1.5 rounded-md text-sm font-medium text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20 transition-colors">
                  <span className="material-symbols-outlined text-[18px]">
                    delete
                  </span>
                  Remove
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-slate-200 dark:border-slate-700 pt-6">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Showing{" "}
            <span className="font-medium text-slate-900 dark:text-white">
              1
            </span>{" "}
            to{" "}
            <span className="font-medium text-slate-900 dark:text-white">
              3
            </span>{" "}
            of{" "}
            <span className="font-medium text-slate-900 dark:text-white">
              4
            </span>{" "}
            lodges
          </p>
          <div className="flex gap-2">
            <button
              className="px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-50"
              disabled=""
            >
              Previous
            </button>
            <button className="px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800">
              Next
            </button>
          </div>
        </div>
      </div>
      <div className="lg:col-span-1 space-y-6">
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm">
          <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-4">
            Quick Post
          </h3>
          <form className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 uppercase mb-1">
                Lodge Name
              </label>
              <input
                className="w-full rounded-lg border-slate-300 bg-slate-50 dark:bg-slate-900 dark:border-slate-600 text-sm p-2.5 focus:border-primary focus:ring-primary"
                placeholder="e.g. Divine Grace Lodge"
                type="text"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 uppercase mb-1">
                  Price (₦)
                </label>
                <input
                  className="w-full rounded-lg border-slate-300 bg-slate-50 dark:bg-slate-900 dark:border-slate-600 text-sm p-2.5 focus:border-primary focus:ring-primary"
                  placeholder={150000}
                  type="number"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 uppercase mb-1">
                  Location
                </label>
                <select className="w-full rounded-lg border-slate-300 bg-slate-50 dark:bg-slate-900 dark:border-slate-600 text-sm p-2.5 focus:border-primary focus:ring-primary">
                  <option>Hilltop</option>
                  <option>Odenigbo</option>
                  <option>Behind Flat</option>
                  <option>Green House</option>
                </select>
              </div>
            </div>
            <button
              className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-2.5 rounded-lg transition-colors text-sm"
              type="button"
            >
              Continue to Details
            </button>
          </form>
        </div>
        <div className="bg-gradient-to-br from-indigo-500 to-primary rounded-xl p-6 text-white shadow-lg relative overflow-hidden">
          <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/10" />
          <div className="relative z-10">
            <h3 className="font-bold text-lg mb-2 flex items-center gap-2">
              <span className="material-symbols-outlined">lightbulb</span>
              Pro Tip
            </h3>
            <p className="text-sm text-blue-50 mb-4 leading-relaxed">
              Lodges with clear photos of the bathroom and kitchen get 3x more
              inquiries from students.
            </p>
            <a
              className="inline-flex items-center text-xs font-bold uppercase tracking-wider bg-white/20 hover:bg-white/30 px-3 py-1.5 rounded transition-colors"
              href="#"
            >
              Read Guide
            </a>
          </div>
        </div>
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-0 shadow-sm overflow-hidden">
          <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center">
            <h3 className="font-bold text-base text-slate-900 dark:text-white">
              Thank you for using UNN Lodge Finder! Here are some recent inquiries from students interested in your lodges.
            </h3>
            <a
              className="text-xs text-primary font-medium hover:underline"
              href="#"
            >
              View All
            </a>
          </div>
          <div className="divide-y divide-slate-100 dark:divide-slate-700">
            <a
              className="block p-4 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
              href="#"
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-medium text-sm text-slate-900 dark:text-white">
                  Chinedu (Student)
                </span>
                <span className="text-xs text-slate-400">2h ago</span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">
                Is the self-con at Hilltop still available for inspection?
              </p>
            </a>
            <a
              className="block p-4 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
              href="#"
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-medium text-sm text-slate-900 dark:text-white">
                  Amaka P.
                </span>
                <span className="text-xs text-slate-400">Yesterday</span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">
                Can I pay in two installments? I really like the...
              </p>
            </a>
            <a
              className="block p-4 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
              href="#"
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-medium text-sm text-slate-900 dark:text-white">
                  Unknown User
                </span>
                <span className="text-xs text-slate-400">2 days ago</span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">
                Please call me back regarding Sunrise Apartments.
              </p>
            </a>
          </div>
        </div>
      </div>
    </div>
  </main>
</>
        }
        </div>
    );
}

export default CDashboard;