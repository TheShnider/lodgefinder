import { useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function Hero () {
    const [search, setSearch] = useState("");
    const navigate = useNavigate();

    const [location, setLocation] = useState("");
    const [budget, setBudget] = useState("");

    const handleSearch = () => {
    navigate(`/results?location=${location}&budget=${budget}`);
  };
    return (
        <div className="relative w-full bg-slate-900">
    {/* Background Image with Overlay */}
    <div className="absolute inset-0 z-0">
      <img
        alt="Modern student lodge exterior"
        className="h-full w-full object-cover opacity-40"
        data-alt="Modern apartment building exterior with warm lighting"
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuDIAMbpXTUFiQBFxOFdQnW8-LKc-26nW09VehAgGuPRLxLvASw5bWli0Bu1uG_q6-s8ElM6MvPLWkF8I0WDykEHUn9lzXjLEwbAVf6QPnVcAOqJp_K2L28MU0iPtrAUpJJIfounYIMNvrE_Bt4lGto0buZ2lt-2KfrSzt25qneb-UsLg0uzWB71PKTY-tM_baoAnB29b1a8f3nFW4HtYOntLVQIPEVOBTpB-ewyZjBdD_1UFPlPngRIFZcDxulX-DT10BrefYjCPYY"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent" />
    </div>
    <div className="relative z-10 mx-auto flex min-h-[600px] max-w-7xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6 lg:px-8">
      <h1 className="mx-auto max-w-4xl text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl mb-6">
        Find Your Perfect UNN Lodge <br className="hidden sm:block" />{" "}
        <span className="text-primary">Without the Trek</span>
      </h1>
      <p className="mx-auto mb-10 max-w-2xl text-lg text-slate-200 sm:text-xl">
        Browse hundreds of verified off-campus accommodations in Nsukka, from
        Hilltop to Odenigbo, right from your phone.
      </p>
      {/* Search Component */}
      <div className="w-full max-w-3xl rounded-xl bg-white p-2 shadow-2xl shadow-black/20 dark:bg-slate-800">
        <form className="flex flex-col gap-2 sm:flex-row">
          <div className="relative flex-1 group">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400 group-focus-within:text-primary transition-colors">
              <span className="material-symbols-outlined">search</span>
            </div>
            <input
              className="block w-full rounded-lg border-0 bg-transparent py-4 pl-10 pr-4 text-slate-900 placeholder:text-slate-400 focus:ring-0 dark:text-white sm:text-sm md:text-base"
              placeholder="Where do you want to live? (e.g., Hilltop)"
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
          </div>
          <div className="h-px w-full bg-slate-200 sm:h-auto sm:w-px dark:bg-slate-700" />
          <div className="relative flex-1 group">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400 group-focus-within:text-primary transition-colors">
              <span className="material-symbols-outlined">attach_money</span>
            </div>
            <select className="block w-full cursor-pointer appearance-none rounded-lg border-0 bg-transparent py-4 pl-10 pr-8 text-slate-900 focus:ring-0 dark:text-white sm:text-sm md:text-base"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
            >
              <option>Budget (Any)</option>
              <option>₦100k - ₦150k</option>
              <option>₦150k - ₦250k</option>
              <option>₦250k+</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400">
              <span className="material-symbols-outlined">expand_more</span>
            </div>
          </div>

          <button
            className="flex items-center justify-center gap-2 rounded-lg bg-primary px-8 py-4 text-base font-bold text-white hover:bg-sky-600 transition-all sm:w-auto"
            type="button"
            onClick={handleSearch}
          >
            Search
          </button>

        </form>
      </div>
      {/* Trust Badges */}
      <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm font-medium text-slate-300">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-[20px]">
            verified_user
          </span>
          Verified Landlords
        </div>
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-[20px]">
            no_accounts
          </span>
          No Middlemen
        </div>
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-[20px]">
            thumb_up
          </span>
          Student Rated
        </div>
      </div>
    </div>
  </div>
    );
}

export default Hero;