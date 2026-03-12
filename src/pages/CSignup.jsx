import { Link } from "react-router-dom";
import { useState } from "react";

function CSignup() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  setError("");

  if (formData.password !== formData.confirmPassword) {
    setError("Passwords do not match.");
    return;
  }

  try {
    setLoading(true);

    const res = await fetch("http://localhost:5000/api/auth/owner/csignup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
        role: "owner"
      })
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data.msg || "Signup failed.");
      return;
    }

    localStorage.setItem("token", data.token);
    alert("Account created successfully!");
    window.location.href = "/CLogin";
  } catch (err) {
    console.error(err); // <-- optional: log actual server error
    setError("Server error. Try again.");
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <>
        <div className="min-h-screen flex flex-col lg:flex-row">
          {/* Left Panel: Visual/Hero */}
          <div
            className="hidden lg:flex w-full lg:w-5/12 xl:w-1/2 relative bg-cover bg-center overflow-hidden"
            style={{
              backgroundImage:
                'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDPfsRoAdodeUIUtw0WVYT03MEe6aAsjB2Jf2ywueB53oYreJZ2tvgxsHFzUGdl4KcbQqhvcb3B8b6WBMxUD5osyP3ZlNDr66CPK2SkkwnRHIx5fYouiS3Q4FOVIhwYYbO76wnme9A5KddkZ3r3jUwK2vncGa2uQDbywkWsiJLi9Frp-MndwhQlfCTb5Ow2sUwoIOqKfizsFoOCZmBfwbcix14N4unxNzJi7yIvI6YrtGcQWFWXNkKlQBUnHTcSbSu8nItV6tZLbbM")',
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10 z-10" />
            <div className="relative z-20 flex flex-col justify-between h-full p-12 xl:p-16 text-white">
              <div>
                <div className="flex items-center gap-3 text-white mb-8">
                  <span className="text-2xl font-bold tracking-tight">LodgeFinder</span>
                </div>
              </div>
              <div className="space-y-6">
                <h1 className="text-4xl xl:text-5xl font-extrabold leading-tight tracking-tight">
                  Partner with us.<br />List your Lodge.
                </h1>
                <p className="text-lg text-gray-200 max-w-md font-medium">
                  Connect directly with UNN students looking for accommodation. Reach
                  thousands of students instantly and fill your rooms faster.
                </p>
                <div className="flex items-center gap-4 pt-4">
                  <div className="flex -space-x-3">
                    <img
                      alt="Student portrait"
                      className="inline-block size-10 rounded-full ring-2 ring-white"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuB6TPAxlStD9jarlt8wLeyRaD5JLwntsvacwxE91GeD4AsoVE2yxPogWVYmKLtDkWeDNEn8jM-6Cra_AOo6CgQPYohhEvEEXdGF-8dfXRWpuT4dANw9TAd9KD-OnFf7rC6Albuhd5VJE44AQFZuKdXhHwl6RCYWz9KrJR_Ves-2_hhOICJX3rsXQ7GKPmrLdLQ_JwIu2P9D5nXsIE7bT1SVjcPEo42Lo4ub6fG9vPpTXxw2oOzqOZC1qNFoom04vfwAgd99g7creSo"
                    />
                    <img
                      alt="Student portrait"
                      className="inline-block size-10 rounded-full ring-2 ring-white"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuAxmhxmzUAEsCWTipk_Ngzm2UPHVKpUc360_8rCybisvk6rRKiLAA8epy6r4PEyHoLW2t2tX-Qs_uKkJPIiJG9M82nnZhmZyhH9qiHJ2oFtsh2j6SvXYlSRvJ5GpycQR2AD4QDGXMBti6rKvRWwaw44Ad2zvb75TtGW7WUuPMkyumCr8fs2u89uyoIIr-ap57jIYDQPYd2KrKXAGGIbIBig9KtyGIGc532hE6I4cPY6thtqtfgDgAtsXJBXjXvJXS7iSM-KSJTI2TE"
                    />
                    <div className="flex items-center justify-center size-10 rounded-full ring-2 ring-white bg-white/20 backdrop-blur-sm text-xs font-bold">
                      +2k
                    </div>
                  </div>
                  <span className="text-sm font-medium text-white/90">
                    Join 500+ other caretakers
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel: Form */}
          <div className="w-full lg:w-7/12 xl:w-1/2 flex flex-col justify-center items-center p-6 sm:p-12 lg:p-16 xl:p-24 overflow-y-auto">
            <div className="w-full max-w-lg mx-auto">
              <div className="lg:hidden flex items-center gap-2 mb-8 text-[#0d171b] dark:text-white">
                <span className="text-xl font-bold">LodgeFinder</span>
              </div>
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-[#0d171b] dark:text-white mb-2">
                  Create Caretaker Account
                </h2>
                <p className="text-[#4c809a] dark:text-gray-400 text-sm">
                  Join our community of trusted lodge owners in Nsukka.
                </p>
              </div>

              <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
                {/* Name and Phone */}
                <div className="flex flex-col sm:flex-row gap-5">
                  <label className="flex flex-col flex-1">
                    <span className="text-[#0d171b] dark:text-gray-200 text-sm font-semibold pb-2">
                      Full Name
                    </span>
                    <input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="form-input flex w-full rounded-lg border border-[#cfdfe7] dark:border-gray-700 bg-white dark:bg-gray-800 text-[#0d171b] dark:text-white h-12 px-4 placeholder:text-[#4c809a] dark:placeholder:text-gray-500 text-base"
                      placeholder="e.g. Chinedu Okeke"
                      type="text"
                    />
                  </label>

                  <label className="flex flex-col flex-1">
                    <span className="text-[#0d171b] dark:text-gray-200 text-sm font-semibold pb-2">
                      Phone Number
                    </span>
                    <input
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="form-input flex w-full rounded-lg border border-[#cfdfe7] dark:border-gray-700 bg-white dark:bg-gray-800 text-[#0d171b] dark:text-white h-12 px-4 placeholder:text-[#4c809a] dark:placeholder:text-gray-500 text-base"
                      placeholder="080 1234 5678"
                      type="tel"
                    />
                  </label>
                </div>

                {/* Email */}
                <label className="flex flex-col">
                  <span className="text-[#0d171b] dark:text-gray-200 text-sm font-semibold pb-2">
                    Email Address
                  </span>
                  <input
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="form-input flex w-full rounded-lg border border-[#cfdfe7] dark:border-gray-700 bg-white dark:bg-gray-800 text-[#0d171b] dark:text-white h-12 px-4 placeholder:text-[#4c809a] dark:placeholder:text-gray-500 text-base"
                    placeholder="caretaker@example.com"
                    type="email"
                  />
                </label>

                {/* Password */}
                <label className="flex flex-col relative group">
                  <span className="text-[#0d171b] dark:text-gray-200 text-sm font-semibold pb-2">
                    Password
                  </span>
                  <input
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    className="form-input flex w-full rounded-lg border border-[#cfdfe7] dark:border-gray-700 bg-white dark:bg-gray-800 text-[#0d171b] dark:text-white h-12 px-4 placeholder:text-[#4c809a] dark:placeholder:text-gray-500 text-base"
                    placeholder="Create a strong password"
                    type="password"
                  />
                </label>

                {/* Confirm Password */}
                <label className="flex flex-col relative group">
                  <span className="text-[#0d171b] dark:text-gray-200 text-sm font-semibold pb-2">
                    Confirm Password
                  </span>
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className="form-input flex w-full rounded-lg border border-[#cfdfe7] dark:border-gray-700 bg-white dark:bg-gray-800 text-[#0d171b] dark:text-white h-12 px-4 placeholder:text-[#4c809a] dark:placeholder:text-gray-500 text-base"
                    placeholder="Repeat password"
                    type="password"
                  />
                </label>

                {/* Terms */}
                <div className="flex items-start gap-3 py-2">
                  <input
                    className="w-4 h-4 text-primary bg-white border-gray-300 rounded focus:ring-primary focus:ring-2 dark:bg-gray-800 dark:border-gray-600"
                    id="terms"
                    type="checkbox"
                  />
                  <label
                    className="text-sm font-medium text-gray-600 dark:text-gray-400"
                    htmlFor="terms"
                  >
                    I agree to the{" "}
                    <a className="text-primary hover:underline" href="#">
                      Terms &amp; Conditions
                    </a>{" "}
                    and{" "}
                    <a className="text-primary hover:underline" href="#">
                      Privacy Policy
                    </a>
                    .
                  </label>
                </div>

                {error && <p className="text-red-500 text-sm mt-2">{error}</p>}

                {/* Submit Button */}
                <button
                  className="flex w-full items-center justify-center rounded-lg h-12 px-5 bg-primary hover:bg-sky-600 text-white text-base font-bold"
                  type="submit"
                  disabled={loading}
                >
                  {loading ? "Creating..." : "Create Account"}
                </button>

                {/* Social Login / Google */}
                <div className="relative flex py-2 items-center">
                  <div className="flex-grow border-t border-gray-200 dark:border-gray-700" />
                  <span className="flex-shrink-0 mx-4 text-gray-400 text-sm font-medium">
                    Or continue with
                  </span>
                  <div className="flex-grow border-t border-gray-200 dark:border-gray-700" />
                </div>
                <button
                  className="flex w-full items-center justify-center gap-3 rounded-lg h-12 px-5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-[#0d171b] dark:text-white text-sm font-bold"
                  type="button"
                >
                  <svg
                    className="size-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M23.766 12.2764C23.766 11.4607 23.6999 10.6406 23.5588 9.83807H12.24V14.4591H18.7217C18.4528 15.9494 17.5885 17.2678 16.323 18.1056V21.1039H20.19C22.4608 19.0139 23.766 15.9274 23.766 12.2764Z"
                      fill="#4285F4"
                    />
                    <path
                      d="M12.24 24.0008C15.4766 24.0008 18.2059 22.9382 20.1945 21.1039L16.3275 18.1055C15.2517 18.8375 13.8627 19.252 12.2445 19.252C9.11388 19.252 6.45946 17.1399 5.50705 14.3003H1.5166V17.3912C3.55371 21.4434 7.7029 24.0008 12.24 24.0008Z"
                      fill="#34A853"
                    />
                    <path
                      d="M5.50253 14.3003C5.00236 12.8099 5.00236 11.1961 5.50253 9.70575V6.61481H1.51649C-0.185517 10.0056 -0.185517 14.0005 1.51649 17.3912L5.50253 14.3003Z"
                      fill="#FBBC05"
                    />
                    <path
                      d="M12.24 4.74966C13.9509 4.7232 15.6044 5.36697 16.8434 6.54867L20.2695 3.12262C18.1001 1.0855 15.2208 -0.0344664 12.24 0.000808666C7.7029 0.000808666 3.55371 2.55822 1.5166 6.61481L5.50264 9.70575C6.45064 6.86173 9.10947 4.74966 12.24 4.74966Z"
                      fill="#EA4335"
                    />
                  </svg>
                  Sign up with Google
                </button>
              </form>

              <div className="mt-8 text-center">
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Already have an account?{" "}
                  <Link
                    to="/CLogin"
                    className="text-primary font-bold hover:underline"
                  >
                    Log in
                  </Link>
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-gray-100 dark:border-gray-800 flex justify-center items-center gap-2">
                <span className="material-symbols-outlined text-green-600 text-[18px]">
                  verified_user
                </span>
                <span className="text-xs text-gray-400 font-medium">
                  Secure &amp; Verified Platform for UNN
                </span>
              </div>
            </div>
          </div>
        </div>
      </>
    </div>
  );
}

export default CSignup;
