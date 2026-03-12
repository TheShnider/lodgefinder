import { Link } from "react-router-dom";

function FeaturedLodges() {
    return (
         <section className="bg-background-light py-20 dark:bg-[#0c161b]">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="mb-12 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Featured Lodges
          </h2>
          <p className="mt-2 text-lg text-slate-600 dark:text-slate-400">
            Top-rated accommodations available now.
          </p>
        </div>
        <Link
          className="group flex items-center gap-1 font-semibold text-primary hover:text-sky-600"
          to="/lodges"
        >
          View all lodges
          <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">
            arrow_forward
          </span>
        </Link>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {/* Lodge Card 1 */}
        <div className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm transition-all hover:shadow-xl dark:bg-slate-800 border border-transparent hover:border-primary/20">
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-200">
            <img
              alt="Student room interior"
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              data-alt="Bright student bedroom with study desk and large window"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCSoDQ0Vw5cWsnl35-SuskDytD2o1uLy2S-uLuVnt5rhSduDnQYwia9-ksOWD5LKneujk1IpiS_8JCjEpwvw_n3gdtcz2xkUDMBIWVGR9WTR4dBSfJJj3Rmwq1yTK6tAOuzL5p1u5H1VMNNvZVkOfD2-jH6SSVrFv0mK3q9J8x_I7JqZe9YHX8TJsbpn-0aFfzdP6JSsBt6EcMnaXwyQcY7eJc9KlUg_o_c8rjJDvti_N_j1Oo8mIgW68NKJYLFrST9AByFf_Fga6Y"
            />
            <div className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold uppercase tracking-wider text-slate-900 backdrop-blur-sm">
              Available
            </div>
          </div>
          <div className="flex flex-1 flex-col p-6">
            <div className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-500 dark:text-slate-400">
              <span className="material-symbols-outlined text-[18px]">
                location_on
              </span>
              Odenigbo, Nsukka
            </div>
            <h3 className="mb-2 text-xl font-bold text-slate-900 dark:text-white group-hover:text-primary">
              Sunrise Villa
            </h3>
            <p className="mb-4 text-sm text-slate-600 line-clamp-2 dark:text-slate-400">
              Modern self-con with running water, tiled floors, and secure gate.
              5 mins walk to gate.
            </p>
            <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-700">
              <div>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  Starting from
                </span>
                <p className="text-lg font-bold text-primary">
                  ₦180,000
                  <span className="text-sm font-normal text-slate-500 dark:text-slate-400">
                    /yr
                  </span>
                </p>
              </div>
              <Link to="/lodgedetails">
              <button className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-colors hover:bg-primary hover:text-white dark:bg-slate-700 dark:text-slate-300 dark:hover:bg-primary dark:hover:text-white">
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
              </Link>
            </div>
          </div>
        </div>
        {/* Lodge Card 2 */}
        <div className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm transition-all hover:shadow-xl dark:bg-slate-800 border border-transparent hover:border-primary/20">
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-200">
            <img
              alt="Lodge interior view"
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              data-alt="Modern apartment interior with sofa and clean walls"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_EgwwE8-FxCMYXnh92ICxbmc7ynTdq1eLblfxzJX8bkCduJQiltZbyoXkJqhmVCQaanayx8FUPSTp-GrjW_RoCp37qwlDgwceWMSmDHdauyklb8w35RtjLrr19lOAX1NWCHkAUv1TMndRGLGslfiSEpvfjIzQ5ffTOODKl92tLv5L13YeUtV7aQLeE046pbSRigJBPHzi6keiyXXpI4Pmi-BzgycvJ7xei938vCg4-ti4GBwMw4WrRrP0o9fMpY_f_BhTd3JQ0_U"
            />
            <div className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold uppercase tracking-wider text-slate-900 backdrop-blur-sm">
              New
            </div>
          </div>
          <div className="flex flex-1 flex-col p-6">
            <div className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-500 dark:text-slate-400">
              <span className="material-symbols-outlined text-[18px]">
                location_on
              </span>
              Hilltop
            </div>
            <h3 className="mb-2 text-xl font-bold text-slate-900 dark:text-white group-hover:text-primary">
              The Haven Lodge
            </h3>
            <p className="mb-4 text-sm text-slate-600 line-clamp-2 dark:text-slate-400">
              Spacious single rooms with shared kitchen. Close to market and
              shuttle park.
            </p>
            <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-700">
              <div>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  Starting from
                </span>
                <p className="text-lg font-bold text-primary">
                  ₦120,000
                  <span className="text-sm font-normal text-slate-500 dark:text-slate-400">
                    /yr
                  </span>
                </p>
              </div>
              <Link to="/lodgedetails">
              <button className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-colors hover:bg-primary hover:text-white dark:bg-slate-700 dark:text-slate-300 dark:hover:bg-primary dark:hover:text-white">
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
              </Link>
            </div>
          </div>
        </div>
        {/* Lodge Card 3 */}
        <div className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm transition-all hover:shadow-xl dark:bg-slate-800 border border-transparent hover:border-primary/20">
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-200">
            <img
              alt="Bright room"
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              data-alt="Cozy bedroom with white walls and natural light"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDKnhrZJwIXmx0Ku5OZXKjnT5HNX9QUB9C6lh3xhWPacT0e0Cnc6d6EWzzDUHlXtfnFRdf-MANohAGWJiFRUlTGIWSuxVmJ6jO6O7BA5PxkDbDjH_muur5uM57-s6akDfnoR9cFLo-jS4bubdmO7F7QSfX0vGp2_tixKjLrWJZeGcRBRB3vSGh6emhoO9vo0MBIHrkDkq920QOn8Ue-OEQDXCTHCzIWO_H4mQWmxHbUPfqfutSZPQ2C96N3_bN2V4N6I_kCE0Fq6gU"
            />
            <div className="absolute right-4 top-4 rounded-full bg-red-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-red-600 backdrop-blur-sm">
              Hot
            </div>
          </div>
          <div className="flex flex-1 flex-col p-6">
            <div className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-500 dark:text-slate-400">
              <span className="material-symbols-outlined text-[18px]">
                location_on
              </span>
              Behind Flat
            </div>
            <h3 className="mb-2 text-xl font-bold text-slate-900 dark:text-white group-hover:text-primary">
              Green Villa
            </h3>
            <p className="mb-4 text-sm text-slate-600 line-clamp-2 dark:text-slate-400">
              Premium self-contain, constant light area, water heater installed.
            </p>
            <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-700">
              <div>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  Starting from
                </span>
                <p className="text-lg font-bold text-primary">
                  ₦250,000
                  <span className="text-sm font-normal text-slate-500 dark:text-slate-400">
                    /yr
                  </span>
                </p>
              </div>
              <Link to="/lodgedetails">
              <button className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-colors hover:bg-primary hover:text-white dark:bg-slate-700 dark:text-slate-300 dark:hover:bg-primary dark:hover:text-white">
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
    );
}

export default FeaturedLodges;