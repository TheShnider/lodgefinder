import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function CLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

const handleLogin = async (e) => {
  e.preventDefault();
  setError("");

  if (!email || !password) {
    setError("Please enter your email and password!");
    return;
  }

  try {
    const res = await fetch("http://localhost:5000/api/auth/owner/clogin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data.msg || "Login failed");
      return;
    }

    localStorage.setItem("token", data.token);
    navigate("/CDashboard"); // redirect after successful login
  } catch (err) {
    setError("Server error. Try again.");
  }
};

  return (
    <div className="min-h-screen flex overflow-x-hidden">
      {/* Split Layout */}
      <div className="flex flex-1 w-full h-full flex-col lg:flex-row">
        {/* Left Side: Hero */}
        <div className="relative hidden lg:flex lg:w-1/2 bg-slate-900 flex-col justify-end p-12 xl:p-20 overflow-hidden">
          <div
            className="absolute inset-0 w-full h-full bg-cover bg-center z-0"
            style={{
              backgroundImage:
                'url("https://lh3.googleusercontent.com/aida-public/AB6AXuChdfIB9TiOet52Q-9Gok4Lm29XMTghXD41m-APkI3kvlITaDyLkdamAof6HC6BOPpcTPnRj-xNG5Nf8lbQetxhuY_6MkRcVEASb1g2zDmmeufPLXa-ICurkJ3iKlbtYMg-qapRVKoCAaOSVgMbX2i3kr2IzDmYoyNa9BY-waGj3imi_wXGbOSAc1Tvevjn4D9-lJlWFgEiQUPz5rjVcLs-WFlsIv5gL1d9l_xwlnhSGvU27AgepSDKw6NQ_AKfzC0d_Nt3CUeCwDQ")',
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-slate-900/10 z-10" />
          <div className="relative z-20 flex flex-col gap-6 max-w-lg">
            <div className="flex items-center gap-2 mb-4">
              <span className="material-symbols-outlined text-primary text-4xl">
                apartment
              </span>
              <span className="text-white font-bold text-2xl tracking-tight">
                UNN Lodges
              </span>
            </div>
            <h1 className="text-4xl xl:text-5xl font-extrabold text-white leading-tight">
              Connecting students with their perfect home away from home.
            </h1>
            <p className="text-slate-300 text-lg leading-relaxed">
              Join hundreds of trusted caretakers managing their properties
              efficiently on the official UNN student housing portal.
            </p>
            <div className="flex items-center gap-4 mt-8 pt-8 border-t border-white/10">
              <div className="flex -space-x-3 rtl:space-x-reverse">
                {/* Caretaker avatars */}
                <img
                  alt="Caretaker 1"
                  className="w-10 h-10 border-2 border-slate-900 rounded-full"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuANFZyONXjwn2-jPX76ILt28AlVksX8r_0dQvsn6aeHIJKI-8dY-SWYFYGcKPsuBf3cSrJMz1zvPKdFcgcF3zNwiSF6Q7hk7G2O4mz7_99k_JdFxgYPiHAB98dJ2QlFE04caeQQpAC9g5KES44wZZEpmvs7kYf3XJmuynnlEXwaUSdD8dEOwGYfaHv3cOjqyus-R29eMY7Q4yTSKJcnH4_Uo7mYOYqQC0WoQdSlLGuGzZvBESq6MEPGxzyMOBaKSVnEFbP69a2Q2DE"
                />
                <img
                  alt="Caretaker 2"
                  className="w-10 h-10 border-2 border-slate-900 rounded-full"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCTps6-nZpZp1u5hVua8e-8poeI74CMMXCzLf7ZgiF_mB3JhVw2asWxK1ecb8n1Rrm6aUhtL2uRig-v09kPE1pQR7z6MIjsRM6gB8FBobpOsTJAtQFuWAc3LZY9zNsGholN-ojtROK7eoXNuisbNRROPBndk9l_9nEjduX_ehAYF7jrzt3UtT4FzUtcEIrzuPJSS_BJxI0zlH0zfemfaS0d_6rNl_rB1sygwh8bHJw3_dEtJzomdb1a-c4wUAN_cqO1_qp6dGIgMWA"
                />
                <img
                  alt="Caretaker 3"
                  className="w-10 h-10 border-2 border-slate-900 rounded-full"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAtCax84Vuy6hhDWDneTRN-P8tSN5beeDQMNwcK-UeKPlLakFsBPn_y67MtzQd44KmQRuHwwREOkuZgG1el49h16szVyia09LPUgfN9dNyG_ERPBBPImA_EHHHjzFF9f4NCWCKzPp7EmanuwXw1kGlHWoI7xKtjarY79W61Iqz3dyyT3R2XxggJ36WUgb1t6EfFBvonnmqwFRU9rrOKS8JxRue68qssEDpxF_AqtTmHKxbObedSl7Mh-QqOLz_63AJzFUKWlH7mFE8"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-white font-bold text-sm">
                  200+ Caretakers
                </span>
                <span className="text-slate-400 text-xs">
                  Currently listing lodges
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Login */}
        <div className="flex flex-1 flex-col justify-center items-center px-4 py-12 lg:px-12 xl:px-24 bg-background-light dark:bg-background-dark w-full lg:w-1/2 overflow-y-auto">
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <span className="material-symbols-outlined text-primary text-3xl">
              apartment
            </span>
            <span className="text-slate-900 dark:text-white font-bold text-xl tracking-tight">
              UNN Lodges
            </span>
          </div>

          <div className="w-full max-w-[480px] flex flex-col gap-8">
            {/* Header */}
            <div className="flex flex-col gap-2 text-center lg:text-left">
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
                Welcome Back
              </h2>
              <p className="text-slate-500 dark:text-slate-400 text-base">
                Please enter your details to access your dashboard.
              </p>
            </div>

            {/* Form */}
            <form className="flex flex-col gap-5" onSubmit={handleLogin}>
              {/* Email */}
              <div className="flex flex-col gap-2">
                <label
                  className="text-sm font-medium text-slate-700 dark:text-slate-300"
                  htmlFor="email"
                >
                  Email Address
                </label>
                <div className="relative">
                  <input
                    id="email"
                    type="email"
                    placeholder="caretaker@unn-lodges.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full h-12 pl-11 pr-4 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all shadow-sm"
                  />
                  <div className="absolute left-0 top-0 h-full w-10 flex items-center justify-center text-slate-400 pointer-events-none">
                    <span className="material-symbols-outlined text-[20px]">
                      mail
                    </span>
                  </div>
                </div>
              </div>

              {/* Password */}
              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center">
                  <label
                    className="text-sm font-medium text-slate-700 dark:text-slate-300"
                    htmlFor="password"
                  >
                    Password
                  </label>
                  <a
                    className="text-sm font-semibold text-primary hover:text-primary/80 hover:underline"
                    href="#"
                  >
                    Forgot Password?
                  </a>
                </div>
                <div className="relative group">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full h-12 pl-11 pr-11 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all shadow-sm"
                  />
                  <div className="absolute left-0 top-0 h-full w-10 flex items-center justify-center text-slate-400 pointer-events-none">
                    <span className="material-symbols-outlined text-[20px]">
                      lock
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-0 top-0 h-full w-10 flex items-center justify-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[20px]">
                      {showPassword ? "visibility_off" : "visibility"}
                    </span>
                  </button>
                </div>
              </div>

              {/* Submit */}
              {error && <p className="text-red-500 text-sm mb-2">{error}</p>}
              <button
                type="submit"
                className="w-full h-12 mt-2 bg-primary hover:bg-sky-500 text-white font-bold rounded-lg shadow-lg shadow-primary/30 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
              >
                <span>Log In</span>
                <span className="material-symbols-outlined text-[20px]">
                  login
                </span>
              </button>
            </form>

            {/* Divider */}
            <div className="relative flex py-2 items-center">
              <div className="flex-grow border-t border-slate-200 dark:border-slate-700" />
              <span className="flex-shrink-0 mx-4 text-slate-400 text-sm">
                Or continue with
              </span>
              <div className="flex-grow border-t border-slate-200 dark:border-slate-700" />
            </div>

            {/* Google Login */}
            <button className="w-full h-12 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-medium border border-slate-200 dark:border-slate-700 rounded-lg transition-colors flex items-center justify-center gap-3">
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                />
              </svg>
              <span>Google</span>
            </button>

            {/* Footer / Register */}
            <div className="text-center mt-4">
              <p className="text-slate-500 dark:text-slate-400 text-sm">
                Don't have an account yet?
                <Link
                  className="font-bold text-primary hover:text-primary/80 hover:underline ml-1"
                  to="/CSignup"
                >
                  Register as Caretaker
                </Link>
              </p>
            </div>

            {/* Trust Badge */}
            <div className="mt-8 p-4 bg-primary/5 dark:bg-primary/10 rounded-lg border border-primary/10 flex items-center gap-3">
              <span className="material-symbols-outlined text-primary text-2xl">
                verified_user
              </span>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-snug">
                <strong>Secure Portal:</strong> This is the official Caretaker
                portal for UNN Lodges. Your data is encrypted and secure.
              </p>
            </div>
          </div>

          {/* Mobile Footer */}
          <div className="mt-auto pt-10 text-center lg:hidden">
            <p className="text-xs text-slate-400">
              © 2023 UNN Lodges Portal. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CLogin;
