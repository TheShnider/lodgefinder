import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import LoginHeader from "../components/LoginHeader";
import DetailsHeader from "../components/DetailsHeader";

function LodgeDetails() {

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  // Helper to check token
  const checkLogin = () => !!localStorage.getItem("token");

  // Set login state on mount
  useEffect(() => {
    setIsLoggedIn(checkLogin());
  }, []);

  // Listen for login changes in the same tab
  useEffect(() => {
    const handleLoginChange = () => setIsLoggedIn(checkLogin());

    // Optional: if you have a login event dispatched
    window.addEventListener("login", handleLoginChange);

    return () => window.removeEventListener("login", handleLoginChange);
  }, []);

  // Listen for login changes across tabs
  useEffect(() => {
    const onStorageChange = (e) => {
      if (e.key === "token") setIsLoggedIn(checkLogin());
    };
    window.addEventListener("storage", onStorageChange);
    return () => window.removeEventListener("storage", onStorageChange);
  }, []);

  const handleBookInspection = () => {
    if (!isLoggedIn) {
      alert("Please sign in to book an inspection.");
      navigate("/login");
      return;
    }
    navigate("/inspection");
  };

  const handleWhatsAppClick = () => {
    if (!isLoggedIn) {
      alert("Please sign in to chat on WhatsApp.");
      return;
    }
    const phoneNumber = "234XXXXXXXXX";
    const message = encodeURIComponent(
      "Hi, I'm interested in your lodge. Please provide more info."
    );
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
  };

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      {isLoggedIn ? <LoginHeader /> : <DetailsHeader />}

  {/* Main Content */}
  <main className="flex-grow">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Breadcrumbs */}
      <div className="flex items-center text-sm text-slate-500 dark:text-slate-400 mb-6 overflow-x-auto whitespace-nowrap">
        <a className="hover:text-primary" href="#">
          Home
        </a>
        <span className="mx-2">/</span>
        <a className="hover:text-primary" href="#">
          Lodges
        </a>
        <span className="mx-2">/</span>
        <span className="text-slate-900 dark:text-white font-medium">
          Sunrise Villa - Deluxe Self-Con
        </span>
      </div>
      {/* Header Title Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">
              Sunrise Villa - Deluxe Self-Con
            </h1>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 border border-green-200 dark:border-green-800">
              <span className="material-symbols-outlined text-[14px]">
                verified
              </span>
              Verified
            </span>
          </div>
          <div className="flex items-center text-slate-500 dark:text-slate-400 text-sm md:text-base">
            <span className="material-symbols-outlined text-[18px] mr-1">
              location_on
            </span>
            Odenigbo, Behind Flat, UNN
          </div>
        </div>
        
        <div className="hidden md:flex flex-col items-end">
          <div className="text-2xl font-bold text-primary">
            ₦150,000{" "}
            <span className="text-sm font-normal text-slate-500 dark:text-slate-400">
              / year
            </span>
          </div>
          <div className="flex items-center gap-1 text-xs text-slate-500 mt-1">
            <span className="material-symbols-outlined text-[14px]">star</span>
            4.8 (24 reviews)
          </div>
        </div>
      </div>
      {/* Hero Gallery */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-2 h-[400px] md:h-[480px] rounded-2xl overflow-hidden mb-8 relative group">
        {/* Main Image */}
        <div className="md:col-span-2 md:row-span-2 h-full relative cursor-pointer">
          <div className="absolute inset-0 bg-slate-200 animate-pulse" />
          <div
            className="w-full h-full bg-cover bg-center hover:scale-105 transition-transform duration-500"
            data-alt="Modern spacious bedroom with natural light"
            style={{
              backgroundImage:
                'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDQXN8be-c-01v2R2KdKvtss5hZkR0AzcVV7uG0j4n-jJl_dnhz19yXgem0jwgmEWit6Nj7jxJZaC6oCmHZJwMOkFUvE3-F3AQiUuNM_n8uGuirN3UCxy6u8d8EmCzVQhrvzz82N8PHdkHJaV6tVGbW-u8ckSPClo6ZMXAwtrOxEHPr0qQsBLde3Q2d9SZslUgphVnIBK7Ckw-hRIPCUbqCQGqkxiFWkdF1LucWXf4DfLfZbBnuB2n1TublPIs72LrNzqeMlhVxIXs")'
            }}
          ></div>
        </div>
        {/* Secondary Images */}
        <div className="hidden md:block h-full relative cursor-pointer">
          <div
            className="w-full h-full bg-cover bg-center hover:scale-105 transition-transform duration-500"
            data-alt="Clean kitchen area with cabinets"
            style={{
              backgroundImage:
                'url("https://lh3.googleusercontent.com/aida-public/AB6AXuA87Sxe2nyvgGNIViKxw8WsLYrxtB_vlMAZTIj_l6GfCPXQLbCLqASd6CaRqBEqCutjJJXNHO3wi8uG9hEN5x1u0QbwOz-6q3zrfX7VFLVkiA7IjPR7-qNNSjVOE-Dtj2IXHs7sYpatYBBphcGqOXehIG3x2_eOxQ2EXNdzV34U3lwxYds6Nnb9nMww5a3xqveCB-1HMVqWWd1HgOqw-UupKNabWAUADqLcGsax66OFlcEN2T2V7eaCLVT5HrdTCZ8Q8DmmAcfMSEE")'
            }}
          ></div>
        </div>
        <div className="hidden md:block h-full relative cursor-pointer">
          <div
            className="w-full h-full bg-cover bg-center hover:scale-105 transition-transform duration-500 rounded-tr-2xl"
            data-alt="Modern tiled bathroom"
            style={{
              backgroundImage:
                'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDZIIgkAGHaTkU_-o0DB_vLrgllYBv3yn4bamUl6Ltn6LcrES1HdNiWT0aagsOHm8fyRVwlAftSJj16qTEsTfKjlEQHafGhvZDijcmGl3yBbzVM4BY_aZ8L1cMrTceJwnXFzu006hHR1bhWork-oVeDwduNRVuBT78we1Ik_y-oOOn0sNAcfeSKczCtPX4w-M0RzYMiVoVJaurpCPjGcIGYAsiU0UKyKNruRzihI-jV9Bmr0rZjaZ3Skb1jz2rfLU8yZIgqEQdZmZE")'
            }}
          ></div>
        </div>
        <div className="hidden md:block h-full relative cursor-pointer">
          <div
            className="w-full h-full bg-cover bg-center hover:scale-105 transition-transform duration-500"
            data-alt="Living area with sofa"
            style={{
              backgroundImage:
                'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDvndJ2FKt1WcPIPEdWWeJOMYL8sunsT3OWAqpfs7W-fiWrIYeb82dQ-KeGdTBAH22anQ3LfoK9eplBk7HXBiZVxbOtprzBvPhYUx7HOzHaZHju8ayJkOStW14Wfpx0iQcLCKCLiNc5LQLDlz_onnmCJ4plP6dmS4RR22UwLbaStvMi8n99HeFFzW_zpdip_uDyt_eIlEn3gs4RCY9WOQXxFWzogfRjw6KrQRcDK_T4ocnIGXh4kzgeutQ1vGX1GEppHZ0RjxX5occ")'
            }}
          ></div>
        </div>
        <div className="hidden md:block h-full relative cursor-pointer">
          <div
            className="w-full h-full bg-cover bg-center hover:scale-105 transition-transform duration-500"
            data-alt="Exterior view of the lodge building"
            style={{
              backgroundImage:
                'url("https://lh3.googleusercontent.com/aida-public/AB6AXuB97r9WuPAbaKLBCpVHaAPr0ioRwNkuG-4QUgOGkr2k5B-_qQ6s8_TcrA1KMmaW18CrKhNN6iwQLAeowey4V284nrOkNsmZqLgB32A2c7koKS-0MWkJ0_lki0xJtJHvVC__2qR5ir9xmBmbHvFp--jZh36KIYa895oTD05f57teOl57LTuMIPX59YueSSNNrNVKzmygU0ZKahrawY85A9UJimzejwLjCYpZQlqgwA1He4hGv-wXdhmsYZyfpaopa3As0SkyZvr_6mU")'
            }}
          ></div>
          {/* View All Button Overlay */}
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center hover:bg-black/50 transition-colors">
            <button className="px-4 py-2 bg-white/20 backdrop-blur-md text-white text-sm font-medium rounded-lg border border-white/30 hover:bg-white/30 transition">
              View all 12 photos
            </button>
          </div>
        </div>
      </div>
      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
        {/* Left Column: Details */}
        <div className="lg:col-span-2 space-y-10">
          {/* Description */}
          <section>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
              About this place
            </h2>
            <div className="prose prose-slate dark:prose-invert max-w-none text-slate-600 dark:text-slate-300">
              <p className="mb-3">
                Welcome to Sunrise Villa, a premium student lodge designed for
                comfort and academic focus. Recently renovated, this
                self-contained apartment offers a spacious bedroom with
                cross-ventilation, ensuring a cool atmosphere year-round.
              </p>
              <p>
                Located in the serene Odenigbo area, it's just a 5-minute walk
                to the shuttle park, making your commute to lectures effortless.
                The compound is secured with a perimeter fence and a gatehouse
                managed by a security guard at night.
              </p>
              <button className="flex items-center gap-1 text-primary font-medium mt-2 hover:underline">
                Show more{" "}
                <span className="material-symbols-outlined text-[18px]">
                  expand_more
                </span>
              </button>
            </div>
          </section>
          <div className="h-px bg-slate-200 dark:bg-slate-800 w-full" />
          {/* Amenities */}
          <section>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
              What this place offers
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-y-4 gap-x-8">
              <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                <span className="material-symbols-outlined text-slate-400">
                  water_drop
                </span>
                <span>Running Water</span>
              </div>
              <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                <span className="material-symbols-outlined text-slate-400">
                  bolt
                </span>
                <span>Standby Generator</span>
              </div>
              <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                <span className="material-symbols-outlined text-slate-400">
                  security
                </span>
                <span>Security Guard</span>
              </div>
              <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                <span className="material-symbols-outlined text-slate-400">
                  grid_view
                </span>
                <span>Tiled Floor</span>
              </div>
              <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                <span className="material-symbols-outlined text-slate-400">
                  checkroom
                </span>
                <span>Wardrobe</span>
              </div>
              <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                <span className="material-symbols-outlined text-slate-400">
                  kitchen
                </span>
                <span>Kitchenette</span>
              </div>
              <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                <span className="material-symbols-outlined text-slate-400">
                  balcony
                </span>
                <span>Balcony</span>
              </div>
              <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                <span className="material-symbols-outlined text-slate-400">
                  fence
                </span>
                <span>Fenced Compound</span>
              </div>
            </div>
            <button className="mt-6 px-6 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-medium text-sm hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
              Show all 15 amenities
            </button>
          </section>
          <div className="h-px bg-slate-200 dark:bg-slate-800 w-full" />
          {/* Location Map */}
          <section>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
              Where you'll be
            </h2>
            <p className="text-slate-500 dark:text-slate-400 mb-4 text-sm">
              Odenigbo, Nsukka - 5 mins walk to UNN shuttle.
            </p>
            <div className="w-full h-64 md:h-80 bg-slate-200 rounded-xl overflow-hidden relative group">
              <div
                className="absolute inset-0 bg-cover bg-center grayscale group-hover:grayscale-0 transition-all duration-500"
                data-location="Odenigbo Nsukka Map View"
                style={{
                  backgroundImage:
                    'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAjt2mroJDhElGWiItzL1Wq35GM5YL5ObPmkYNKiC4T_5tNMHLb3VFhDfiKQurmULHDWP5txihD66VAzIaykwcBNXzPiTkf64ediF9ytYQIhD2q3qenJGHJ054d_0nqac1KF2NIo-buexLNEZ-zYnu-KSf6VVyx2tevRy1JkvGgMNSBYwIAbLh57DwC3V8BIFm9O23tCLLkfJsB0N4OtT3fr4ROdoo6kSoZdZ0DdjjbW10tvXLxkm5W4j_XIKrqb_n3vH1WcsQsy9o")'
                }}
              >
                {/* Using a generic map placeholder image background for demo */}
                <div
                  className="absolute inset-0 bg-slate-300"
                  style={{
                    backgroundImage:
                      'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCd2KEu4xAOD_zW5oiUjXUc5LqH6dbP6Xda-46c9KDSL4mgiRF-Pd854X3OznlsIs5puJVKhGRKevWnOtV-p74rFPAicfyRFYcLfvoQnKdlwrwq0DQkP5jAW1V8sjTdSAuJaiRRBMBTPiHsPz-FM-ERYYzNIIwzSbXO3JcVz9apu2hLY_y2rA3N56-Vv7FCZIuQWa2Gg4fMLA5VOasCDY9g55sDXYVtwO3SPtBUD6n2f_ur5PSQwpb2kNZvs4VGf3RgTlCYxv-KWS0")',
                    backgroundSize: "cover",
                    opacity: "0.8"
                  }}
                />
                <div className="w-full h-full bg-[url('https://maps.googleapis.com/maps/api/staticmap?center=6.8647,7.4191&zoom=15&size=800x400&sensor=false&key=YOUR_API_KEY')] bg-cover bg-center bg-no-repeat">
                  {/* Placeholder for map visual */}
                  <div className="w-full h-full flex items-center justify-center bg-slate-200 dark:bg-slate-800 text-slate-400">
                    <span className="material-symbols-outlined text-4xl">
                      map
                    </span>
                    <span className="ml-2">Map view not available in demo</span>
                  </div>
                </div>
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <div className="bg-primary text-white p-2 rounded-full shadow-lg shadow-primary/40 animate-bounce">
                  <span className="material-symbols-outlined block">
                    home_pin
                  </span>
                </div>
              </div>
            </div>
          </section>
        </div>
        {/* Right Column: Sticky Sidebar */}
        <div className="lg:col-span-1">
          <div className="lg:sticky lg:top-24 space-y-6">
            {/* Booking Card */}
            <div className="bg-white dark:bg-slate-850 rounded-xl shadow-lg border border-slate-100 dark:border-slate-800 p-6">
              <div className="flex justify-between items-end mb-6">
                <div>
                  <span className="text-3xl font-bold text-slate-900 dark:text-white">
                    ₦150k
                  </span>
                  <span className="text-slate-500 dark:text-slate-400">
                    / year
                  </span>
                </div>
              </div>
              <div className="space-y-3 mb-6">
             <button
             onClick={handleBookInspection}
             className={`w-full flex items-center justify-center h-12 rounded-lg font-bold transition shadow-lg
            ${isLoggedIn
              ? "bg-primary text-white hover:bg-primary/90 shadow-primary/25"
              : "bg-primary/60 text-white/70 shadow-none"
            }`}
             >
             {isLoggedIn ? "Book Inspection" : "Sign in to Book"}
           </button>

            <button
            onClick={handleWhatsAppClick}
            className={`w-full flex items-center justify-center h-12 rounded-lg transition shadow-lg
            ${isLoggedIn
              ? "bg-green-500 text-white hover:bg-green-600 shadow-green-500/25"
              : "bg-slate-300 text-slate-600 shadow-none"
            }`}
            >
             {isLoggedIn ? (
            <>
              <span className="material-symbols-outlined mr-2 text-[20px]">chat</span>
              Chat on WhatsApp
            </>
            ) : (
            "Sign in to Chat"
             )}
            </button>
            </div>        
              <div className="flex items-center justify-center text-xs text-slate-400 gap-1 mb-4">
                <span className="material-symbols-outlined text-[16px]">
                  lock
                </span>
                Payments are secure
              </div>
              <div className="border-t border-slate-100 dark:border-slate-800 pt-4">
                <div className="flex justify-between text-sm text-slate-600 dark:text-slate-300 mb-2">
                  <span>Total Rent</span>
                  <span>₦150,000</span>
                </div>
                <div className="flex justify-between text-sm text-slate-600 dark:text-slate-300 mb-2">
                  <span>Agency &amp; Agreement</span>
                  <span>₦25,000</span>
                </div>
                <div className="flex justify-between text-base font-bold text-slate-900 dark:text-white mt-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                  <span>Total First Payment</span>
                  <span>₦175,000</span>
                </div>
              </div>
            </div>
            {/* Caretaker Card */}
            <div className="bg-white dark:bg-slate-850 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-5">
              <div className="flex items-center gap-4 mb-4">
                <div className="size-12 rounded-full bg-slate-200 overflow-hidden">
                  <img
                    alt="Caretaker"
                    className="w-full h-full object-cover"
                    data-alt="Portrait of the caretaker"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDbcFthL1AVklF3QZsVQI3uCmp-zQzsaD6NdzRh19ZFJafr4LBlVVRWO8Gps_1aJQfbuFmp50vFDw6xdwTPUOQulCQAQyZC5Sz2HJHKNV46xI3G6yzpDsB34HXvqFeZgE2ty57_KZ4ll8a3obySOTFmvuX8FaJPXq-TPfyo9jahI68KzvJA4YBo8oUQbaW0oyi45xav3vpBlnFy3D5FpxhpfH2ulMqghrvrQiWfdeNbIUY3y2o9dgDYt9evTqWWGL_zX3gN0HJs3Ik"
                  />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white">
                    Chinedu Okeke
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Lodge Manager • 4 Years Exp.
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="flex-1 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition">
                  View Profile
                </button>
                <button className="flex-1 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition flex items-center justify-center gap-1">
                  <span className="material-symbols-outlined text-[16px]">
                    call
                  </span>{" "}
                  Call
                </button>
              </div>
            </div>
            {/* Safety Warning */}
            <div className="bg-red-50 dark:bg-red-900/10 rounded-xl p-4 border border-red-100 dark:border-red-900/30 flex gap-3">
              <div className="min-w-6 text-red-500 dark:text-red-400">
                <span className="material-symbols-outlined">warning</span>
              </div>
              <div>
                <h4 className="text-sm font-bold text-red-700 dark:text-red-400">
                  Safety Tip
                </h4>
                <p className="text-xs text-red-600 dark:text-red-300/80 mt-1 leading-relaxed">
                  Do not pay any money for rent or inspection before you
                  physically see the lodge.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    {/* Similar Listings */}
    <section className="bg-white dark:bg-slate-850 py-12 mt-12 border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-8">
          More lodges like this
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Card 1 */}
          <a className="group block" href="#">
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden mb-3">
            <div
               className="w-full h-full bg-cover bg-center transition-transform duration-500 ease-out group-hover:scale-105"
                style={{
                  backgroundImage:
                    'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBClqiZFivdUUQ-6-3K14snOK9nKe2kOmjTUMnAMtQ3kxV8krXA1qBZwj3MywQ9TvpTgY-oY_mPoZsybPwb-avcvuT4nwHwMGnl_tF5s1sdRRMp4mAQmOXlSy2M724RUKMreSnvPmMnDEuimIxUPRETLGxQFlyX7QpHz3rwqwS4MALnbLxmbrkj3gwUEAAu27KlrC7YWtreTyZ6aabKrakX-ILJPApY8BBRICFh_VFa73f8BXW3c14dyUB1GHj5pd2OdIo2-Ad2DTY")'
                }}
              ></div>
              <div className="absolute top-2 right-2 p-1.5 bg-white/90 backdrop-blur rounded-full shadow-sm text-slate-900">
                <span className="material-symbols-outlined block text-[20px]">
                  favorite
                </span>
              </div>
            </div>
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white group-hover:text-primary transition">
                  Hilltop Heights
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Behind Hilltop market
                </p>
              </div>
              <div className="flex items-center gap-1 text-sm text-slate-900 dark:text-white font-medium">
                <span className="material-symbols-outlined text-[16px]">
                  star
                </span>{" "}
                4.5
              </div>
            </div>
            <p className="mt-1 text-slate-900 dark:text-white font-semibold">
              ₦130,000{" "}
              <span className="font-normal text-slate-500">/ year</span>
            </p>
          </a>
          {/* Card 2 */}
          <a className="group block" href="#">
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden mb-3">
            <div
            className="w-full h-full bg-cover bg-center transition-transform duration-500 ease-out group-hover:scale-105"
             style={{
                  backgroundImage:
                    'url("https://lh3.googleusercontent.com/aida-public/AB6AXuB_o1MZF0Wk_sBwqFro6lypovUfbNH5Bh9v_kaa1n6N_JVSUyuXksLl-LYVzofXjNuxiicJS5HJfFsvYztb8kwx3QbmmGoFCJNN7IaB6LV9obAgYyhJHfcteeEcJLCccaKyokZ7U4Iq5kDK8kQV8eIPZzvGWzFk_At3uxs_Jifo2Qcki1Xgan3GTc7ASm2mJHCn8RwkmCyESogLGZpI75wDR19c8aulcrIJj3I7QLiuxYeUFGVnjTolcWvLDveEWVky4gJ4_CwOjG0")'
                }}
              ></div>
              <div className="absolute top-2 right-2 p-1.5 bg-white/90 backdrop-blur rounded-full shadow-sm text-slate-900">
                <span className="material-symbols-outlined block text-[20px]">
                  favorite
                </span>
              </div>
            </div>
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white group-hover:text-primary transition">
                  Campus Villa
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Greenhouse area
                </p>
              </div>
              <div className="flex items-center gap-1 text-sm text-slate-900 dark:text-white font-medium">
                <span className="material-symbols-outlined text-[16px]">
                  star
                </span>{" "}
                4.9
              </div>
            </div>
            <p className="mt-1 text-slate-900 dark:text-white font-semibold">
              ₦160,000{" "}
              <span className="font-normal text-slate-500">/ year</span>
            </p>
          </a>
          {/* Card 3 */}
          <a className="group block" href="#">
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden mb-3">
                 <div
                  className="w-full h-full bg-cover bg-center transition-transform duration-500 ease-out group-hover:scale-105"
                 style={{
                  backgroundImage:
                    'url("https://lh3.googleusercontent.com/aida-public/AB6AXuB3MJ8y0tl7xZN-qPjjkEiV0t4LksOS_UvqfNss2llVayNZ4l2e4hUMnuIOU8vY5z4S2JlA3dSNF_-hPxEOF5V7T5dE5FZTHl3HEKhW-PxNwZ8WB816GjY2nNKshNZb9huzyLLGHen9izR7wsrnm3Q22hBWhInsSY2QjuIoMYvi7PG-cPS33Uj9u0KG5sneg6zmWV8Ozvl0auoo5q2SCZepffUzEBwCSqp4l2skaaRhCksGz65ZFPoeS4ie-ky72jeSZHkqBcA5a3c")'
                }}
              ></div>
              <div className="absolute top-2 right-2 p-1.5 bg-white/90 backdrop-blur rounded-full shadow-sm text-slate-900">
                <span className="material-symbols-outlined block text-[20px]">
                  favorite
                </span>
              </div>
            </div>
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white group-hover:text-primary transition">
                  Student Haven
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Close to SUB
                </p>
              </div>
              <div className="flex items-center gap-1 text-sm text-slate-900 dark:text-white font-medium">
                <span className="material-symbols-outlined text-[16px]">
                  star
                </span>{" "}
                4.2
              </div>
            </div>
            <p className="mt-1 text-slate-900 dark:text-white font-semibold">
              ₦140,000{" "}
              <span className="font-normal text-slate-500">/ year</span>
            </p>
          </a>
          {/* Card 4 */}
          <a className="group block" href="#">
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden mb-3">
              <div
                  className="w-full h-full bg-cover bg-center transition-transform duration-500 ease-out group-hover:scale-105"
                 style={{
                  backgroundImage:
                    'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBnh9x4nLZ8gv5l2_UQXqLA-11Kso_grluZxiC702R_y7QkCWyo5F8CXOIfZCO_Rs1Xs05aUZ0hbAW0wtYfhxUR2UYzL30SqFAkgowmRc5Qok5rBN8YSnmSNj__3MQP4sDkfYt_YE3ud4LkBBn5DNNnrWV3CzXSXb_kH2UgHZu13AfErrKFtTVTTnLR6foYGtncOQvnZrDRDxOTX9jKwvLOXqduyI3OirPomDA12122sg4SiUtLaxlrJ2Yhrbsw5vISa5xINOjtGNE")'
                }}
              ></div>
              <div className="absolute top-2 right-2 p-1.5 bg-white/90 backdrop-blur rounded-full shadow-sm text-slate-900">
                <span className="material-symbols-outlined block text-[20px]">
                  favorite
                </span>
              </div>
            </div>
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white group-hover:text-primary transition">
                  Royal Suites
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Margaret Ekpo Ref
                </p>
              </div>
              <div className="flex items-center gap-1 text-sm text-slate-900 dark:text-white font-medium">
                <span className="material-symbols-outlined text-[16px]">
                  star
                </span>{" "}
                5.0
              </div>
            </div>
            <p className="mt-1 text-slate-900 dark:text-white font-semibold">
              ₦180,000{" "}
              <span className="font-normal text-slate-500">/ year</span>
            </p>
          </a>
        </div>
      </div>
    </section>
  </main>
  {/* Footer */}
  <footer className="bg-white dark:bg-background-dark border-t border-slate-200 dark:border-slate-800 py-8">
    <div className="max-w-7xl mx-auto px-4 text-center text-slate-500 dark:text-slate-400 text-sm">
      <p>© 2024 LodgeFinder. Made with ❤️ for UNN Students.</p>
    </div>
  </footer>
</div>
);
};

export default LodgeDetails;