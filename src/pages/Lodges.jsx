import HeaderWrapper from "../components/HeaderWrapper";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";

function Lodges () {
    return (
        <div className="min-h-screen flex flex-col overflow-x-hidden">
        {
            <>
    <HeaderWrapper />
  {/* Compact Search / Hero Section */}
  <div className="bg-slate-900 py-8 relative overflow-hidden">
    <div
      className="absolute inset-0 z-0 opacity-20"
      data-alt="University campus background pattern"
      style={{
        backgroundImage:
          'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBAhxHHmLJz_uLSiq1uwYhE88-fekzrBrsb1WDx-agH4ESrtfOD4c75T7iz9C-nTKECEUj6MWZ0Ug720c8gAscef0qZmD49YiKG-8jBV5Bs6pzrzHj7jqR9eXylXrZu910aOxkTaOc3l_i0JRuKaPg5se0LX0iOWysC2rp7IHvydRa1VCziOhfevv85-FTWik_6wiTdtS4KgQfKxCpyhCKCqzqydCcS2hrb9Okl2041BDQwJkKYsgtjNi5UkrMai3t74Kp9UmJXA9k")',
        backgroundSize: "cover",
        backgroundPosition: "center"
      }}
    />
    <div className="absolute inset-0 bg-gradient-to-r from-slate-900 to-slate-800/80 z-0" />
    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div>
          <h1 className="text-white text-2xl font-bold mb-1">
            Find your perfect lodge
          </h1>
          <p className="text-slate-300 text-sm">
            Search through verified student accommodations in Nsukka
          </p>
        </div>
        <div className="w-full md:w-auto md:min-w-[400px]">
          <div className="flex w-full items-stretch rounded-lg h-12 shadow-lg">
            <div className="text-slate-400 flex bg-white dark:bg-slate-800 items-center justify-center pl-4 rounded-l-lg border-y border-l border-transparent">
              <span className="material-symbols-outlined">search</span>
            </div>
            <input
              className="flex-1 w-full bg-white dark:bg-slate-800 text-slate-900 dark:text-white border-0 focus:ring-0 text-sm placeholder:text-slate-400"
              placeholder="Search by lodge name..."
              type="text"
            />
            <button className="bg-primary hover:bg-primary/90 text-white font-bold px-6 rounded-r-lg transition-colors flex items-center gap-2">
              Search
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* Main Content */}
  <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
    <div className="flex flex-col lg:flex-row gap-8">
      {/* Sidebar Filters */}
      <aside className="w-full lg:w-72 shrink-0 space-y-8">
        {/* Mobile Filter Toggle (Visual only for this demo) */}
        <div className="lg:hidden flex justify-between items-center bg-white dark:bg-slate-800 p-4 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 cursor-pointer">
          <span className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <span className="material-symbols-outlined">filter_list</span>{" "}
            Filters
          </span>
          <span className="material-symbols-outlined text-slate-400">
            expand_more
          </span>
        </div>
        <div className="hidden lg:block space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="text-slate-900 dark:text-white text-lg font-bold">
              Filters
            </h2>
            <button className="text-sm text-primary font-medium hover:underline">
              Reset
            </button>
          </div>
          {/* Price Range */}
          <div className="bg-white dark:bg-slate-800 p-5 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-slate-900 dark:text-white font-semibold text-sm">
                Price Range (Yearly)
              </h3>
            </div>
            {/* Slider Component Reuse */}
            <div className="relative w-full pt-6 pb-2">
              <div className="h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-600 relative">
                <div className="absolute left-[10%] right-[30%] h-1.5 rounded-full bg-primary" />
                {/* Thumb 1 */}
                <div className="absolute left-[10%] top-1/2 -translate-y-1/2 -translate-x-1/2 size-5 bg-white border-2 border-primary rounded-full shadow cursor-pointer hover:scale-110 transition-transform" />
                <div className="absolute left-[10%] -top-7 -translate-x-1/2 text-xs font-bold text-slate-700 dark:text-slate-300">
                  ₦80k
                </div>
                {/* Thumb 2 */}
                <div className="absolute right-[30%] top-1/2 -translate-y-1/2 translate-x-1/2 size-5 bg-white border-2 border-primary rounded-full shadow cursor-pointer hover:scale-110 transition-transform" />
                <div className="absolute right-[30%] -top-7 translate-x-1/2 text-xs font-bold text-slate-700 dark:text-slate-300">
                  ₦250k
                </div>
              </div>
            </div>
          </div>
          {/* Area Filter */}
          <div className="bg-white dark:bg-slate-800 p-5 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
            <h3 className="text-slate-900 dark:text-white font-semibold text-sm mb-3">
              Location / Area
            </h3>
            <div className="space-y-2">
              <label className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700/50 cursor-pointer transition-colors group">
                <input
                  defaultChecked=""
                  className="rounded border-slate-300 text-primary focus:ring-primary h-4 w-4"
                  type="checkbox"
                />
                <span className="text-sm text-slate-700 dark:text-slate-300 group-hover:text-primary transition-colors">
                  Hilltop
                </span>
                <span className="ml-auto text-xs text-slate-400 bg-slate-100 dark:bg-slate-700 px-2 py-0.5 rounded-full">
                  24
                </span>
              </label>
              <label className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700/50 cursor-pointer transition-colors group">
                <input
                  className="rounded border-slate-300 text-primary focus:ring-primary h-4 w-4"
                  type="checkbox"
                />
                <span className="text-sm text-slate-700 dark:text-slate-300 group-hover:text-primary transition-colors">
                  Odim Gate
                </span>
                <span className="ml-auto text-xs text-slate-400 bg-slate-100 dark:bg-slate-700 px-2 py-0.5 rounded-full">
                  12
                </span>
              </label>
              <label className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700/50 cursor-pointer transition-colors group">
                <input
                  className="rounded border-slate-300 text-primary focus:ring-primary h-4 w-4"
                  type="checkbox"
                />
                <span className="text-sm text-slate-700 dark:text-slate-300 group-hover:text-primary transition-colors">
                  Behind Flat
                </span>
                <span className="ml-auto text-xs text-slate-400 bg-slate-100 dark:bg-slate-700 px-2 py-0.5 rounded-full">
                  8
                </span>
              </label>
              <label className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700/50 cursor-pointer transition-colors group">
                <input
                  className="rounded border-slate-300 text-primary focus:ring-primary h-4 w-4"
                  type="checkbox"
                />
                <span className="text-sm text-slate-700 dark:text-slate-300 group-hover:text-primary transition-colors">
                  Green House
                </span>
                <span className="ml-auto text-xs text-slate-400 bg-slate-100 dark:bg-slate-700 px-2 py-0.5 rounded-full">
                  15
                </span>
              </label>
            </div>
          </div>
          {/* Room Type */}
          <div className="bg-white dark:bg-slate-800 p-5 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
            <h3 className="text-slate-900 dark:text-white font-semibold text-sm mb-3">
              Room Type
            </h3>
            <div className="space-y-2">
              <label className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700/50 cursor-pointer transition-colors group">
                <div className="flex items-center justify-center size-8 rounded-full bg-blue-50 dark:bg-blue-900/20 text-primary">
                  <span className="material-symbols-outlined text-[18px]">
                    single_bed
                  </span>
                </div>
                <span className="text-sm text-slate-700 dark:text-slate-300 font-medium">
                  Self Contain
                </span>
                <input
                  defaultChecked=""
                  className="ml-auto border-slate-300 text-primary focus:ring-primary h-4 w-4"
                  name="roomtype"
                  type="radio"
                />
              </label>
              <label className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700/50 cursor-pointer transition-colors group">
                <div className="flex items-center justify-center size-8 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-500">
                  <span className="material-symbols-outlined text-[18px]">
                    meeting_room
                  </span>
                </div>
                <span className="text-sm text-slate-700 dark:text-slate-300 font-medium">
                  Single Room
                </span>
                <input
                  className="ml-auto border-slate-300 text-primary focus:ring-primary h-4 w-4"
                  name="roomtype"
                  type="radio"
                />
              </label>
              <label className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700/50 cursor-pointer transition-colors group">
                <div className="flex items-center justify-center size-8 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-500">
                  <span className="material-symbols-outlined text-[18px]">
                    apartment
                  </span>
                </div>
                <span className="text-sm text-slate-700 dark:text-slate-300 font-medium">
                  Flat / Apt
                </span>
                <input
                  className="ml-auto border-slate-300 text-primary focus:ring-primary h-4 w-4"
                  name="roomtype"
                  type="radio"
                />
              </label>
            </div>
          </div>
          <button className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-3 px-4 rounded-xl shadow-md transition-all active:scale-[0.98]">
            Apply Filters
          </button>
        </div>
      </aside>
      {/* Results Grid */}
      <div className="flex-1 w-full">
        {/* Results Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              48 Lodges Found
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Showing results for "..."
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-slate-500 dark:text-slate-400 whitespace-nowrap">
              Sort by:
            </span>
            <div className="relative">
              <select className="appearance-none bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-sm rounded-lg focus:ring-primary focus:border-primary block w-full p-2.5 pr-8 cursor-pointer font-medium">
                <option>Recommended</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Newest Added</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-500">
                <span className="material-symbols-outlined text-sm">
                  expand_more
                </span>
              </div>
            </div>
          </div>
        </div>
        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="group bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden hover:shadow-lg transition-all hover:-translate-y-1">
            <div className="relative h-48 overflow-hidden">
              <img
                alt="Sunshine Villa Exterior view"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                data-alt="Modern beige two-story building with balconies"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDYgm4dO8ihR_IvqshCJ4DYPwf6FsAK4MqqdN7JGHqoBXmIdciFbuXh5XOg6taUb2biGLguH-dT7OHThVp0_WO6_xzLzEseYHr322UlGeT18N_MMgqFm9NmE5fJzjCM9LRPxELRoIBic9zUfHZQV8YTimgMucPx9xLB4Qz7VyploZ5BkVZ3scr1hH_OcIeJNM4ir_kgLHkStWPloxkxJY1H-8-ElrW0_bjZkOIryqjlzIwlXfE4YIztLOiv84evKP9Av4qtwCn_EMM"
              />
              <div className="absolute top-3 right-3 bg-green-100 text-green-700 text-xs font-bold px-2.5 py-1 rounded-full border border-green-200 shadow-sm flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px]">
                  check_circle
                </span>
                Available
              </div>
              <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-sm text-white text-xs px-2 py-1 rounded flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px]">
                  photo_camera
                </span>{" "}
                5
              </div>
            </div>
            <div className="p-4">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white line-clamp-1 group-hover:text-primary transition-colors">
                  Sunrise Villa
                </h3>
                <div className="flex items-center text-amber-500 gap-0.5 text-xs font-bold">
                  <span className="material-symbols-outlined text-[16px] fill-current">
                    star
                  </span>
                  4.5
                </div>
              </div>
              <div className="flex items-center gap-1 text-slate-500 dark:text-slate-400 text-sm mb-3">
                <span
                  className="material-symbols-outlined text-[18px]"
                  data-location="Nsukka"
                >
                  location_on
                </span>
                <span className="truncate">Odenigbo, near water tank</span>
              </div>
              <p className="text-slate-600 dark:text-slate-300 text-sm mb-4 line-clamp-2">
                Spacious self-con with running water, constant light, and tiled
                floors. Close to campus gate.
              </p>
              <div className="border-t border-slate-100 dark:border-slate-700 pt-3 flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Per Year
                  </p>
                  <p className="text-xl font-black text-primary">₦150,000</p>
                </div>
                <Link
                  to="/lodgedetails"
                  className="bg-primary/10 hover:bg-primary hover:text-white text-primary rounded-lg p-2 transition-colors flex items-center justify-center"
                    >
                  <span className="material-symbols-outlined block">
                    arrow_forward
                  </span>
                </Link>
              </div>
            </div>
          </div>
          {/* Card 2 */}
          <div className="group bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden hover:shadow-lg transition-all hover:-translate-y-1">
            <div className="relative h-48 overflow-hidden">
              <img
                alt="Divine Favour Lodge Exterior"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                data-alt="Small white lodge with blue roof"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCT5PBIJhe__vrmFFHZfbBfeghKy2-Cmh3HUjh9du-jyhmmaO7K3295L404oOxYYmNiSoY9_QoCYccboPOCJ2rpUa7XbBxMV6FLtnbcWGeQ4fS6AlwQGzwe6sDL4oMCJWHtl5-y9Upu_SrUNbHJErreV8mj2EtegN73x9PfaHoqEOVtwnrqLJnGHLbcLY23Ii9Pez9qNoilU4LYibUe76OKfkrTvgthZs9h7hJPaGUz1JgmDlgEPcX4Cm1Sq6Tv45FrXFqfYBSpUo4"
              />
              <div className="absolute top-3 right-3 bg-amber-100 text-amber-700 text-xs font-bold px-2.5 py-1 rounded-full border border-amber-200 shadow-sm flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px]">
                  warning
                </span>
                Few Left
              </div>
            </div>
            <div className="p-4">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white line-clamp-1 group-hover:text-primary transition-colors">
                  Divine Favour Lodge
                </h3>
                <div className="flex items-center text-slate-400 gap-0.5 text-xs font-bold">
                  <span className="material-symbols-outlined text-[16px]">
                    star
                  </span>
                  New
                </div>
              </div>
              <div className="flex items-center gap-1 text-slate-500 dark:text-slate-400 text-sm mb-3">
                <span
                  className="material-symbols-outlined text-[18px]"
                  data-location="Nsukka"
                >
                  location_on
                </span>
                <span className="truncate">Odim Gate, beside church</span>
              </div>
              <p className="text-slate-600 dark:text-slate-300 text-sm mb-4 line-clamp-2">
                Newly built single rooms. Wardrobe included. Very secure
                environment with fence.
              </p>
              <div className="border-t border-slate-100 dark:border-slate-700 pt-3 flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Per Year
                  </p>
                  <p className="text-xl font-black text-primary">₦120,000</p>
                </div>
                <button className="bg-primary/10 hover:bg-primary hover:text-white text-primary rounded-lg p-2 transition-colors">
                  <span className="material-symbols-outlined block">
                    arrow_forward
                  </span>
                </button>
              </div>
            </div>
          </div>
          {/* Card 3 */}
          <div className="group bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden hover:shadow-lg transition-all hover:-translate-y-1">
            <div className="relative h-48 overflow-hidden">
              <img
                alt="Royal Palace Apartments"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                data-alt="Modern apartment complex with glass windows"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCdv3SXCJhYkagKtYUs69djsoV48AAI5yeNF-zwfL3rwHWbShNtuMjbJvwWSd1TGjxbU8ZDumQhtIsYma0o3BtRnc5nVSJcyZOYIkOPxYJd1mn_zOgebjB5iaZyPm_32drx1Pe_h4u5si-gooXrXSXZzZyoKhIKZvomHlQgkFHbOMFAINwagOtS3qQgUUVuxatIP4adjuffp-BmaILkhxlRCdx7u1A8_LpoUeAFXkVgOHGkWF6F4eamZ3-ezB3VPrZ6cfya2hUoaJI"
              />
              <div className="absolute top-3 right-3 bg-green-100 text-green-700 text-xs font-bold px-2.5 py-1 rounded-full border border-green-200 shadow-sm flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px]">
                  check_circle
                </span>
                Available
              </div>
            </div>
            <div className="p-4">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white line-clamp-1 group-hover:text-primary transition-colors">
                  Royal Palace Apts
                </h3>
                <div className="flex items-center text-amber-500 gap-0.5 text-xs font-bold">
                  <span className="material-symbols-outlined text-[16px] fill-current">
                    star
                  </span>
                  4.8
                </div>
              </div>
              <div className="flex items-center gap-1 text-slate-500 dark:text-slate-400 text-sm mb-3">
                <span
                  className="material-symbols-outlined text-[18px]"
                  data-location="Nsukka"
                >
                  location_on
                </span>
                <span className="truncate">Behind Flat, near stadium</span>
              </div>
              <p className="text-slate-600 dark:text-slate-300 text-sm mb-4 line-clamp-2">
                Luxury serviced apartments. Generator, security, ample parking
                space. Best for comfort.
              </p>
              <div className="border-t border-slate-100 dark:border-slate-700 pt-3 flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Per Year
                  </p>
                  <p className="text-xl font-black text-primary">₦350,000</p>
                </div>
                <button className="bg-primary/10 hover:bg-primary hover:text-white text-primary rounded-lg p-2 transition-colors">
                  <span className="material-symbols-outlined block">
                    arrow_forward
                  </span>
                </button>
              </div>
            </div>
          </div>
          {/* Card 4 */}
          <div className="group bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden hover:shadow-lg transition-all hover:-translate-y-1">
            <div className="relative h-48 overflow-hidden">
              <img
                alt="Student Haven Lodge"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                data-alt="Cozy cottage style student housing"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBetTosbfxhLB909dpJ5XNmiy4AJhEXUs00tCn-E78gohvffqXi325QWtA7jzjf3eaJPbDdpAOHah4iNkmrtvBDTExefqR8t9fe2v6xg3QLZ9mlBZdgAK_MvS2yMU5HYAmfoX4IoOyVkYSAeeN5X_gk577-_zQSaWyG3-V2uayXAg8y1vpfkqkcIw8JVKIOioMHYyQMPEFJn6XJHQW56Do0QFk7xpg75MmiG0EDErRl1P0HlzVbcWUv65ScgKQVSQKRfZvF6ScgN28"
              />
              <div className="absolute top-3 right-3 bg-green-100 text-green-700 text-xs font-bold px-2.5 py-1 rounded-full border border-green-200 shadow-sm flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px]">
                  check_circle
                </span>
                Available
              </div>
            </div>
            <div className="p-4">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white line-clamp-1 group-hover:text-primary transition-colors">
                  Student Haven
                </h3>
                <div className="flex items-center text-amber-500 gap-0.5 text-xs font-bold">
                  <span className="material-symbols-outlined text-[16px] fill-current">
                    star
                  </span>
                  4.0
                </div>
              </div>
              <div className="flex items-center gap-1 text-slate-500 dark:text-slate-400 text-sm mb-3">
                <span
                  className="material-symbols-outlined text-[18px]"
                  data-location="Nsukka"
                >
                  location_on
                </span>
                <span className="truncate">Green House, close to market</span>
              </div>
              <p className="text-slate-600 dark:text-slate-300 text-sm mb-4 line-clamp-2">
                Affordable rooms with shared kitchen. Good community and quiet
                for studying.
              </p>
              <div className="border-t border-slate-100 dark:border-slate-700 pt-3 flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Per Year
                  </p>
                  <p className="text-xl font-black text-primary">₦90,000</p>
                </div>
                <button className="bg-primary/10 hover:bg-primary hover:text-white text-primary rounded-lg p-2 transition-colors">
                  <span className="material-symbols-outlined block">
                    arrow_forward
                  </span>
                </button>
              </div>
            </div>
          </div>
          {/* Card 5 */}
          <div className="group bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden hover:shadow-lg transition-all hover:-translate-y-1">
            <div className="relative h-48 overflow-hidden">
              <img
                alt="Blue Sky Lodge"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                data-alt="Tall building with blue painted balconies"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBIJN7-phQhxj7VshuswHcz32FpbupWjon5wdwWhm-KqPfVDNPeFUgxMqmzDouGEvfq4nUxzMlg_W83aZkKrpU5mAn88T5l_M3lRY1kE8nCM7XTIWQNew9Cctzs6sCgv8TnfcCfm67oOptqEEgRlD79WpAVLGCQShzDbuuDoVbzBF0UEURqjw62FDiPWwYTcPZ6xoXa1_G1E1fsTH8oz2TucC0TMUuU5O_kip-Y2ga99tvLN_rb3pXz3fJj-nmjlsPN9n-hWjPZ1FM"
              />
              <div className="absolute top-3 right-3 bg-red-100 text-red-700 text-xs font-bold px-2.5 py-1 rounded-full border border-red-200 shadow-sm flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px]">
                  block
                </span>
                Sold Out
              </div>
              {/* Overlay for Sold Out */}
              <div className="absolute inset-0 bg-white/50 dark:bg-black/50 backdrop-grayscale" />
            </div>
            <div className="p-4 opacity-75">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white line-clamp-1">
                  Blue Sky Lodge
                </h3>
                <div className="flex items-center text-amber-500 gap-0.5 text-xs font-bold">
                  <span className="material-symbols-outlined text-[16px] fill-current">
                    star
                  </span>
                  4.2
                </div>
              </div>
              <div className="flex items-center gap-1 text-slate-500 dark:text-slate-400 text-sm mb-3">
                <span
                  className="material-symbols-outlined text-[18px]"
                  data-location="Nsukka"
                >
                  location_on
                </span>
                <span className="truncate">Hilltop, Anglican Road</span>
              </div>
              <p className="text-slate-600 dark:text-slate-300 text-sm mb-4 line-clamp-2">
                Modern self-contained apartments. Water heater and AC points
                available.
              </p>
              <div className="border-t border-slate-100 dark:border-slate-700 pt-3 flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Per Year
                  </p>
                  <p className="text-xl font-black text-slate-400">₦200,000</p>
                </div>
                <button
                  className="bg-slate-100 text-slate-400 cursor-not-allowed rounded-lg p-2"
                  disabled=""
                >
                  <span className="material-symbols-outlined block">
                    arrow_forward
                  </span>
                </button>
              </div>
            </div>
          </div>
          {/* Card 6 */}
          <div className="group bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden hover:shadow-lg transition-all hover:-translate-y-1">
            <div className="relative h-48 overflow-hidden">
              <img
                alt="Peace Villa"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                data-alt="Modern geometric concrete building with large windows"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA0miIhvBUFf6Ji8IUR_8CW_ql7DHzY2CIMixDiDPGsprVPfc9xdy1NsCVPxhhiOnC8Z1o2o18Mh94l_AhDrb8iP7S6r1BATEkJruV9RV8qITOov3czZswrpOdGTI7DxGJ4z_fYaK2r8QFQsqeIsaRXbCqA54BP6E77o4boU6jNELEbIsk7hurUePl0jYAocGT1ESCFwiesgSHrGajGZevEZl1h90-12bT-3Bv8kuyKJaPR15hT_QZuWZhETn4NPXHdQFPMSpiIE3U"
              />
              <div className="absolute top-3 right-3 bg-green-100 text-green-700 text-xs font-bold px-2.5 py-1 rounded-full border border-green-200 shadow-sm flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px]">
                  check_circle
                </span>
                Available
              </div>
            </div>
            <div className="p-4">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white line-clamp-1 group-hover:text-primary transition-colors">
                  Peace Villa
                </h3>
                <div className="flex items-center text-slate-400 gap-0.5 text-xs font-bold">
                  <span className="material-symbols-outlined text-[16px]">
                    star
                  </span>
                  New
                </div>
              </div>
              <div className="flex items-center gap-1 text-slate-500 dark:text-slate-400 text-sm mb-3">
                <span
                  className="material-symbols-outlined text-[18px]"
                  data-location="Nsukka"
                >
                  location_on
                </span>
                <span className="truncate">Odim Gate, Campus end</span>
              </div>
              <p className="text-slate-600 dark:text-slate-300 text-sm mb-4 line-clamp-2">
                Very close to school. Perfect for engineering students. Water
                runs twice a week.
              </p>
              <div className="border-t border-slate-100 dark:border-slate-700 pt-3 flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Per Year
                  </p>
                  <p className="text-xl font-black text-primary">₦110,000</p>
                </div>
                <button className="bg-primary/10 hover:bg-primary hover:text-white text-primary rounded-lg p-2 transition-colors">
                  <span className="material-symbols-outlined block">
                    arrow_forward
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
        {/* Pagination */}
        <div className="mt-10 flex items-center justify-center gap-2">
          <button className="flex items-center justify-center size-10 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-50">
            <span className="material-symbols-outlined">chevron_left</span>
          </button>
          <button className="flex items-center justify-center size-10 rounded-lg bg-primary text-white font-bold shadow-md shadow-primary/20">
            1
          </button>
          <button className="flex items-center justify-center size-10 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 font-medium">
            2
          </button>
          <button className="flex items-center justify-center size-10 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 font-medium">
            3
          </button>
          <span className="text-slate-400 px-2">...</span>
          <button className="flex items-center justify-center size-10 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 font-medium">
            8
          </button>
          <button className="flex items-center justify-center size-10 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800">
            <span className="material-symbols-outlined">chevron_right</span>
          </button>
        </div>
      </div>
    </div>
  </main>
  <Footer loginPage={true} />
</>
        }
        </div>
    );
}

export default Lodges;
