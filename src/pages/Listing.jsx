import { Link } from "react-router-dom";

function Listing () {
    return (
        <div className="relative flex h-auto min-h-screen w-full flex-col overflow-x-hidden">
  {/* Top Navigation */}
    <header className="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-solid border-b-[#e7eff3] bg-white dark:bg-[#1a282f] dark:border-gray-800 px-4 py-3 md:px-10 lg:px-40">
    <div className="flex items-center gap-4 text-[#0d171b] dark:text-white">
      <div className="size-8 flex items-center justify-center text-primary">
        <span className="material-symbols-outlined text-3xl">home_work</span>
      </div>
      <h2 className="text-[#0d171b] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em]">
        UNN Lodges
      </h2>
    </div>
    <div className="hidden md:flex flex-1 justify-end gap-8">
      <div className="flex items-center gap-9">
        <Link
          className="text-[#0d171b] dark:text-gray-200 text-sm font-medium leading-normal hover:text-primary transition-colors"
          to="/cdashboard"
        >
          My Dashboard
        </Link>
        <a
          className="text-[#0d171b] dark:text-gray-200 text-sm font-medium leading-normal hover:text-primary transition-colors"
          href="#"
        >
          For Caretakers
        </a>
        <a
          className="text-[#0d171b] dark:text-gray-200 text-sm font-medium leading-normal hover:text-primary transition-colors"
          href="#"
        >
          Support
        </a>
      </div>
      <div className="flex items-center gap-4">
        <div className="size-10 overflow-hidden rounded-full border-2 border-primary/20 cursor-pointer hover:border-primary transition-colors">
          <img
            alt="User Profile"
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuC5jo-1uo77OxpeVU_DgZqE-6eGa7JqxYTTAiTrpMvZNB7TaIYxzd9n7n9tyb3c57iH8iXwk_cjVqrmf8ix9weLIiqZxzCcsztIGLY1im8I1xZPXnfOnmYFppeLYIV7848BZehpPSD_13S0xN5G0CDkvBmzl0z-P-ZEBroH2S4uuD-EyXbzAirfSp-MhtFTJv8I5i0wRKAS8ji7CZCgTqRy-ElKdAjyYGbI03VhTIUz6t7ZfS2xFjyKtQSHCHCBj4YNt6M0_bIsiNI"
          />
        </div>
      </div>
    </div>
    {/* Mobile Menu Icon */}
    <div className="md:hidden text-[#0d171b] dark:text-white">
      <span className="material-symbols-outlined">menu</span>
    </div>
  </header>
  <main className="flex-1 w-full max-w-[1280px] mx-auto px-4 py-8 md:px-10 lg:px-40">
    {/* Hero / Intro Section */}
    <div className="flex flex-col gap-6 mb-10">
      <div className="flex flex-col gap-3 max-w-[720px]">
        <h1 className="text-[#0d171b] dark:text-white text-3xl md:text-4xl font-black leading-tight tracking-[-0.033em]">
          List Your Lodge on UNN Lodges
        </h1>
        <p className="text-[#4c809a] dark:text-gray-400 text-lg font-normal leading-normal">
          Help students find their new home. It takes less than 2 minutes to
          create a listing.
        </p>
      </div>
    </div>
    {/* How it works cards */}
    <section className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
      <div className="flex flex-col gap-3 rounded-xl border border-[#cfdfe7] dark:border-gray-700 bg-white dark:bg-[#1a282f] p-5 shadow-sm">
        <div className="text-primary bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center">
          <span className="material-symbols-outlined">edit_document</span>
        </div>
        <div>
          <h2 className="text-[#0d171b] dark:text-white text-base font-bold leading-tight">
            1. Fill Details
          </h2>
          <p className="text-[#4c809a] dark:text-gray-400 text-sm mt-1">
            Enter basic info like name, price, and location.
          </p>
        </div>
      </div>
      <div className="flex flex-col gap-3 rounded-xl border border-[#cfdfe7] dark:border-gray-700 bg-white dark:bg-[#1a282f] p-5 shadow-sm">
        <div className="text-primary bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center">
          <span className="material-symbols-outlined">add_a_photo</span>
        </div>
        <div>
          <h2 className="text-[#0d171b] dark:text-white text-base font-bold leading-tight">
            2. Upload Photos
          </h2>
          <p className="text-[#4c809a] dark:text-gray-400 text-sm mt-1">
            Showcase the rooms and lodge environment.
          </p>
        </div>
      </div>
      <div className="flex flex-col gap-3 rounded-xl border border-[#cfdfe7] dark:border-gray-700 bg-white dark:bg-[#1a282f] p-5 shadow-sm">
        <div className="text-primary bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center">
          <span className="material-symbols-outlined">rocket_launch</span>
        </div>
        <div>
          <h2 className="text-[#0d171b] dark:text-white text-base font-bold leading-tight">
            3. Go Live
          </h2>
          <p className="text-[#4c809a] dark:text-gray-400 text-sm mt-1">
            Students start contacting you immediately.
          </p>
        </div>
      </div>
    </section>
    {/* Main Form Container */}
    <div className="flex flex-col lg:flex-row gap-8 items-start">
      {/* Left Column: The Form */}
      <div className="flex-1 w-full space-y-6">
        {/* Section 1: Property Basics */}
        <div className="bg-white dark:bg-[#1a282f] rounded-xl border border-[#cfdfe7] dark:border-gray-700 overflow-hidden shadow-sm">
          <div className="px-6 py-4 border-b border-[#cfdfe7] dark:border-gray-700 bg-gray-50/50 dark:bg-white/5">
            <h3 className="text-lg font-bold text-[#0d171b] dark:text-white flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">
                info
              </span>
              Property Details
            </h3>
          </div>
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <label className="flex flex-col gap-2 col-span-2 md:col-span-1">
              <span className="text-sm font-bold text-[#0d171b] dark:text-gray-200">
                Lodge Name
              </span>
              <input
                className="form-input w-full rounded-lg border-[#cfdfe7] bg-gray-50 dark:bg-gray-800 dark:border-gray-600 focus:border-primary focus:ring-primary h-12 px-4 placeholder:text-gray-400 text-base"
                placeholder="e.g. Hilltop Villa"
                type="text"
              />
            </label>
            <label className="flex flex-col gap-2 col-span-2 md:col-span-1">
              <span className="text-sm font-bold text-[#0d171b] dark:text-gray-200">
                Room Type
              </span>
              <div className="relative">
                <select className="form-select w-full rounded-lg border-[#cfdfe7] bg-gray-50 dark:bg-gray-800 dark:border-gray-600 focus:border-primary focus:ring-primary h-12 px-4 text-base appearance-none">
                  <option disabled="" selected="" value="">
                    Select type
                  </option>
                  <option value="self-con">Self Contain</option>
                  <option value="single-room">Single Room</option>
                  <option value="one-bedroom">One Bedroom Flat</option>
                  <option value="two-bedroom">Two Bedroom Flat</option>
                </select>
                <span className="material-symbols-outlined absolute right-4 top-3 pointer-events-none text-gray-500">
                  expand_more
                </span>
              </div>
            </label>
            <label className="flex flex-col gap-2 col-span-2">
              <span className="text-sm font-bold text-[#0d171b] dark:text-gray-200">
                Description
              </span>
              <textarea
                className="form-textarea w-full rounded-lg border-[#cfdfe7] bg-gray-50 dark:bg-gray-800 dark:border-gray-600 focus:border-primary focus:ring-primary min-h-[120px] p-4 placeholder:text-gray-400 text-base resize-y"
                placeholder="Describe the lodge... Is it quiet? Close to school gate? Renovated?"
                defaultValue={""}
              />
            </label>
          </div>
        </div>
        {/* Section 2: Location & Price */}
        <div className="bg-white dark:bg-[#1a282f] rounded-xl border border-[#cfdfe7] dark:border-gray-700 overflow-hidden shadow-sm">
          <div className="px-6 py-4 border-b border-[#cfdfe7] dark:border-gray-700 bg-gray-50/50 dark:bg-white/5">
            <h3 className="text-lg font-bold text-[#0d171b] dark:text-white flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">
                location_on
              </span>
              Location &amp; Price
            </h3>
          </div>
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <label className="flex flex-col gap-2 col-span-2">
              <span className="text-sm font-bold text-[#0d171b] dark:text-gray-200">
                Address / Nearest Landmark
              </span>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-4 top-3 text-gray-400">
                  place
                </span>
                <input
                  className="form-input w-full rounded-lg border-[#cfdfe7] bg-gray-50 dark:bg-gray-800 dark:border-gray-600 focus:border-primary focus:ring-primary h-12 pl-12 pr-4 placeholder:text-gray-400 text-base"
                  placeholder="e.g. Behind Flat, Nsukka"
                  type="text"
                />
              </div>
            </label>
            <label className="flex flex-col gap-2 col-span-2 md:col-span-1">
              <span className="text-sm font-bold text-[#0d171b] dark:text-gray-200">
                Annual Rent
              </span>
              <div className="relative">
                <span className="absolute left-4 top-3 text-gray-500 font-bold">
                  ₦
                </span>
                <input
                  className="form-input w-full rounded-lg border-[#cfdfe7] bg-gray-50 dark:bg-gray-800 dark:border-gray-600 focus:border-primary focus:ring-primary h-12 pl-10 pr-4 placeholder:text-gray-400 text-base"
                  placeholder="200,000"
                  type="number"
                />
              </div>
            </label>
            <label className="flex flex-col gap-2 col-span-2 md:col-span-1">
              <span className="text-sm font-bold text-[#0d171b] dark:text-gray-200">
                Availability
              </span>
              <div className="flex gap-4 h-12 items-center">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    defaultChecked=""
                    className="form-radio text-primary border-gray-300 focus:ring-primary w-5 h-5"
                    name="availability"
                    type="radio"
                  />
                  <span className="text-[#0d171b] dark:text-white">
                    Available Now
                  </span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    className="form-radio text-primary border-gray-300 focus:ring-primary w-5 h-5"
                    name="availability"
                    type="radio"
                  />
                  <span className="text-[#0d171b] dark:text-white">
                    Coming Soon
                  </span>
                </label>
              </div>
            </label>
          </div>
        </div>
        {/* Section 3: Amenities */}
        <div className="bg-white dark:bg-[#1a282f] rounded-xl border border-[#cfdfe7] dark:border-gray-700 overflow-hidden shadow-sm">
          <div className="px-6 py-4 border-b border-[#cfdfe7] dark:border-gray-700 bg-gray-50/50 dark:bg-white/5">
            <h3 className="text-lg font-bold text-[#0d171b] dark:text-white flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">
                check_circle
              </span>
              Amenities
            </h3>
          </div>
          <div className="p-6">
            <p className="text-sm text-[#4c809a] dark:text-gray-400 mb-4">
              Select all that apply to your lodge.
            </p>
            <div className="flex flex-wrap gap-3">
              {/* Amenity Item */}
              <div className="relative">
                <input
                  className="amenity-checkbox hidden peer"
                  id="water"
                  type="checkbox"
                />
                <label
                  className="flex items-center gap-2 px-4 py-2 rounded-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 cursor-pointer transition-all hover:bg-gray-50 dark:hover:bg-gray-700 text-sm font-medium text-gray-700 dark:text-gray-300"
                  htmlFor="water"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    water_drop
                  </span>
                  Running Water
                </label>
              </div>
              <div className="relative">
                <input
                  className="amenity-checkbox hidden peer"
                  id="power"
                  type="checkbox"
                />
                <label
                  className="flex items-center gap-2 px-4 py-2 rounded-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 cursor-pointer transition-all hover:bg-gray-50 dark:hover:bg-gray-700 text-sm font-medium text-gray-700 dark:text-gray-300"
                  htmlFor="power"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    bolt
                  </span>
                  Electric Light
                </label>
              </div>
              <div className="relative">
                <input
                  className="amenity-checkbox hidden peer"
                  id="security"
                  type="checkbox"
                />
                <label
                  className="flex items-center gap-2 px-4 py-2 rounded-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 cursor-pointer transition-all hover:bg-gray-50 dark:hover:bg-gray-700 text-sm font-medium text-gray-700 dark:text-gray-300"
                  htmlFor="security"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    security
                  </span>
                  Security/Gate
                </label>
              </div>
              <div className="relative">
                <input
                  className="amenity-checkbox hidden peer"
                  id="wardrobe"
                  type="checkbox"
                />
                <label
                  className="flex items-center gap-2 px-4 py-2 rounded-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 cursor-pointer transition-all hover:bg-gray-50 dark:hover:bg-gray-700 text-sm font-medium text-gray-700 dark:text-gray-300"
                  htmlFor="wardrobe"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    checkroom
                  </span>
                  Wardrobe
                </label>
              </div>
              <div className="relative">
                <input
                  className="amenity-checkbox hidden peer"
                  id="kitchen"
                  type="checkbox"
                />
                <label
                  className="flex items-center gap-2 px-4 py-2 rounded-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 cursor-pointer transition-all hover:bg-gray-50 dark:hover:bg-gray-700 text-sm font-medium text-gray-700 dark:text-gray-300"
                  htmlFor="kitchen"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    kitchen
                  </span>
                  Kitchen
                </label>
              </div>
              <div className="relative">
                <input
                  className="amenity-checkbox hidden peer"
                  id="tiles"
                  type="checkbox"
                />
                <label
                  className="flex items-center gap-2 px-4 py-2 rounded-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 cursor-pointer transition-all hover:bg-gray-50 dark:hover:bg-gray-700 text-sm font-medium text-gray-700 dark:text-gray-300"
                  htmlFor="tiles"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    grid_view
                  </span>
                  Tiled Floor
                </label>
              </div>
            </div>
          </div>
        </div>
        {/* Section 4: Photos */}
        <div className="bg-white dark:bg-[#1a282f] rounded-xl border border-[#cfdfe7] dark:border-gray-700 overflow-hidden shadow-sm">
          <div className="px-6 py-4 border-b border-[#cfdfe7] dark:border-gray-700 bg-gray-50/50 dark:bg-white/5">
            <h3 className="text-lg font-bold text-[#0d171b] dark:text-white flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">
                imagesmode
              </span>
              Photos
            </h3>
          </div>
          <div className="p-6">
            <div className="flex flex-col items-center justify-center w-full min-h-[200px] border-2 border-dashed border-[#cfdfe7] dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors cursor-pointer group">
              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-primary text-2xl">
                    cloud_upload
                  </span>
                </div>
                <p className="mb-2 text-sm text-[#0d171b] dark:text-white">
                  <span className="font-bold">Click to upload</span> or drag and
                  drop
                </p>
                <p className="text-xs text-[#4c809a] dark:text-gray-400">
                  SVG, PNG, JPG (MAX. 10 photos)
                </p>
              </div>
              <input
                className="hidden"
                id="dropzone-file"
                multiple=""
                type="file"
              />
            </div>
            {/* Preview of uploaded (dummy) images */}
            <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="relative group rounded-lg overflow-hidden border border-[#cfdfe7] dark:border-gray-700">
                <img
                  alt="Apartment interior"
                  className="w-full h-24 object-cover"
                  data-alt="Modern apartment interior with sofa"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDn4lAGgCj3WbEtQ14FGHDtxdkoQ7E2EU-E9SJgi8ZL1HGYSCtXcI_n-MgADHpG90IVKPircHZKwi_L-aLEcgTsc0D1CjZiNQZLcm8-r4aWOw_wqv6WBGxpfRAErBuGaFZU7Wstz6mL0MArRpLTAJHzqqEHQc2YxAWa0HHq7Ow0mCsa72H04BxtNIDCQQSasHDb8IjTqRZbEgQnKuLBxRMlpztqPoY7mz6oeRCFK-EHMbVjRFZpJZjuKm1XxUpopWo0r1wBN2-Aq58"
                />
                <button className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="material-symbols-outlined text-[16px] block">
                    close
                  </span>
                </button>
              </div>
              <div className="relative group rounded-lg overflow-hidden border border-[#cfdfe7] dark:border-gray-700">
                <img
                  alt="Bedroom interior"
                  className="w-full h-24 object-cover"
                  data-alt="Bright bedroom with window"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuB8vDQ-vgB3y-VfqBO1omeei2jW-xUKksjg2WjzlP784CClJC94yD-vmWH5l1eYPwkqQvrSvoWPB-EqwXoUKvCyUajsnl0ixfc5X_Qc_P0ehyGmzzB5MXq1Tn9xbcQ0bBr0AJ4yWoc_5ffCbJJcCL7IoHFHZ5IGWi-0iijAGNa_Ya7z0o1qaRyeyhOpnFu9UMZ8t9L4hHTLF5UpGe35BiUml4fpS4nBB9RNaOlq6LpsIN6UQygGaLaDniuFcDNmqTrfoBVNH_zQSZw"
                />
                <button className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="material-symbols-outlined text-[16px] block">
                    close
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Right Column: Summary / Submit (Sticky on Desktop) */}
      <div className="lg:w-[340px] w-full flex-shrink-0">
        <div className="lg:sticky lg:top-24 flex flex-col gap-4">
          <div className="bg-white dark:bg-[#1a282f] rounded-xl border border-[#cfdfe7] dark:border-gray-700 p-6 shadow-sm">
            <h3 className="text-lg font-bold text-[#0d171b] dark:text-white mb-4">
              Ready to Post?
            </h3>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-3 text-sm text-[#4c809a] dark:text-gray-300">
                <span className="material-symbols-outlined text-green-500 text-[20px]">
                  check_circle
                </span>
                <span>
                  Your listing will be visible to thousands of students.
                </span>
              </li>
              <li className="flex items-start gap-3 text-sm text-[#4c809a] dark:text-gray-300">
                <span className="material-symbols-outlined text-green-500 text-[20px]">
                  check_circle
                </span>
                <span>Direct contact from interested tenants.</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-[#4c809a] dark:text-gray-300">
                <span className="material-symbols-outlined text-green-500 text-[20px]">
                  check_circle
                </span>
                <span>No hidden agency fees.</span>
              </li>
            </ul>
            <button className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-sky-600 text-white font-bold py-3 px-6 rounded-lg transition-colors shadow-lg shadow-blue-500/30">
              <span className="material-symbols-outlined">publish</span>
              Publish Listing
            </button>
            <p className="text-xs text-center text-[#4c809a] dark:text-gray-500 mt-4">
              By publishing, you agree to our{" "}
              <a className="underline hover:text-primary" href="#">
                Terms of Service
              </a>
              .
            </p>
          </div>
          {/* Help Card */}
          <div className="bg-[#e0f2fe] dark:bg-sky-900/20 rounded-xl border border-sky-100 dark:border-sky-800 p-5">
            <div className="flex gap-3">
              <span className="material-symbols-outlined text-primary">
                support_agent
              </span>
              <div>
                <h4 className="font-bold text-[#0d171b] dark:text-white text-sm">
                  Need Help?
                </h4>
                <p className="text-xs text-[#4c809a] dark:text-sky-200 mt-1">
                  Contact our support team if you have trouble uploading photos.
                </p>
                <a
                  className="text-xs font-bold text-primary mt-2 inline-block"
                  href="#"
                >
                  Contact Support →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </main>
  {/* Footer */}
  <footer className="mt-20 border-t border-[#cfdfe7] dark:border-gray-800 bg-white dark:bg-[#1a282f] py-8">
    <div className="max-w-[1280px] mx-auto px-4 md:px-10 lg:px-40 text-center text-sm text-[#4c809a] dark:text-gray-500">
      <p>© 2024 UNN Lodges. All rights reserved.</p>
    </div>
  </footer>
</div>
    )
}

export default Listing;