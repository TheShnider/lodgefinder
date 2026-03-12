import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";

function Signup() {
    const [formData, setFormData] = useState({
  name: "",
  email: "",
  phone: "",
  department: "",
  level: "",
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

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch("http://localhost:5000/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({...formData,role: "student"}),

      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.msg);
        return;
      }

      localStorage.setItem("token", data.token);
      alert("Account created successfully!");

    } catch (err) {
      setError("Server error. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <Header />

      {
        <>
  <div className="flex-grow flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-background-light dark:bg-[#0c161b]">
    <div className="w-full max-w-6xl">
      <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row">
        <div className="hidden md:block md:w-5/12 lg:w-1/2 relative bg-slate-900">
          <img
            alt="UNN Campus Lodge"
            className="absolute inset-0 w-full h-full object-cover opacity-60"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDIAMbpXTUFiQBFxOFdQnW8-LKc-26nW09VehAgGuPRLxLvASw5bWli0Bu1uG_q6-s8ElM6MvPLWkF8I0WDykEHUn9lzXjLEwbAVf6QPnVcAOqJp_K2L28MU0iPtrAUpJJIfounYIMNvrE_Bt4lGto0buZ2lt-2KfrSzt25qneb-UsLg0uzWB71PKTY-tM_baoAnB29b1a8f3nFW4HtYOntLVQIPEVOBTpB-ewyZjBdD_1UFPlPngRIFZcDxulX-DT10BrefYjCPYY"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
          <div className="relative h-full flex flex-col justify-end p-10 lg:p-16 z-10">
            <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 backdrop-blur-sm text-white border border-white/20">
              <span className="material-symbols-outlined text-2xl">school</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4 leading-tight">
              Find your home away from home.
            </h2>
            <p className="text-slate-300 text-lg mb-8">
              Join thousands of UNN students who found their perfect lodge
              without the stress of agents.
            </p>
            <div className="flex items-center gap-4 text-sm text-slate-300 font-medium">
              <div className="flex -space-x-3">
                <img
                  alt="Student 1"
                  className="h-10 w-10 rounded-full border-2 border-slate-900 object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDrHKe99k7E3rn5LnRQcB95CMEBSISJFECyl9OokLUN8Zwg1_iAr9g0OnG5p3DHVb29jpq0ZX05TtdrnQq-5MFXBHj1f1trmzRlVZ3XW84yZohjpCcZxdiw028pYhqUWT8wFIXqMqubVOc-ZuMiI-zLgUq15o2c-SQeQ9AGyxcVLkpaXMb9dEMwlptSSMtE7Xj2XwqIA_ZNQvFAlFGbA9ADerhgRnvGDSvc6y0i7mbL6Ni5uJCi4OV2nmvgPAJfMn9kmbgdLBrhYDc"
                />
                <img
                  alt="Student 2"
                  className="h-10 w-10 rounded-full border-2 border-slate-900 object-cover bg-slate-700"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCSoDQ0Vw5cWsnl35-SuskDytD2o1uLy2S-uLuVnt5rhSduDnQYwia9-ksOWD5LKneujk1IpiS_8JCjEpwvw_n3gdtcz2xkUDMBIWVGR9WTR4dBSfJJj3Rmwq1yTK6tAOuzL5p1u5H1VMNNvZVkOfD2-jH6SSVrFv0mK3q9J8x_I7JqZe9YHX8TJsbpn-0aFfzdP6JSsBt6EcMnaXwyQcY7eJc9KlUg_o_c8rjJDvti_N_j1Oo8mIgW68NKJYLFrST9AByFf_Fga6Y"
                />
                <img
                  alt="Student 3"
                  className="h-10 w-10 rounded-full border-2 border-slate-900 object-cover bg-slate-700"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_EgwwE8-FxCMYXnh92ICxbmc7ynTdq1eLblfxzJX8bkCduJQiltZbyoXkJqhmVCQaanayx8FUPSTp-GrjW_RoCp37qwlDgwceWMSmDHdauyklb8w35RtjLrr19lOAX1NWCHkAUv1TMndRGLGslfiSEpvfjIzQ5ffTOODKl92tLv5L13YeUtV7aQLeE046pbSRigJBPHzi6keiyXXpI4Pmi-BzgycvJ7xei938vCg4-ti4GBwMw4WrRrP0o9fMpY_f_BhTd3JQ0_U"
                />
              </div>
              <p>Join 2,000+ students</p>
            </div>
          </div>
        </div>
        <div className="w-full md:w-7/12 lg:w-1/2 p-8 sm:p-12 lg:p-16 overflow-y-auto">
          <div className="max-w-md mx-auto">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                Create Student Account
              </h2>
              <p className="mt-2 text-slate-600 dark:text-slate-400">
                Fill in your details to get started with UNN Lodge Finder.
              </p>
            </div>
            <button
              className="w-full flex items-center justify-center gap-3 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg px-4 py-3 text-slate-700 dark:text-slate-200 font-medium hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors"
              type="button"
            >
              <svg
                className="h-5 w-5"
                height={24}
                viewBox="0 0 24 24"
                width={24}
                xmlns="http://www.w3.org/2000/svg"
              >
                <g transform="matrix(1, 0, 0, 1, 27.009001, -39.238998)">
                  <path
                    d="M -3.264 51.509 C -3.264 50.719 -3.334 49.969 -3.454 49.239 L -14.754 49.239 L -14.754 53.749 L -8.284 53.749 C -8.574 55.229 -9.424 56.479 -10.684 57.329 L -10.684 60.329 L -6.824 60.329 C -4.564 58.239 -3.264 55.159 -3.264 51.509 Z"
                    fill="#4285F4"
                  />
                  <path
                    d="M -14.754 63.239 C -11.514 63.239 -8.804 62.159 -6.824 60.329 L -10.684 57.329 C -11.764 58.049 -13.134 58.489 -14.754 58.489 C -17.884 58.489 -20.534 56.379 -21.484 53.529 L -25.464 53.529 L -25.464 56.619 C -23.494 60.539 -19.444 63.239 -14.754 63.239 Z"
                    fill="#34A853"
                  />
                  <path
                    d="M -21.484 53.529 C -21.734 52.769 -21.864 51.959 -21.864 51.129 C -21.864 50.299 -21.734 49.489 -21.484 48.729 L -21.484 45.639 L -25.464 45.639 C -26.284 47.269 -26.754 49.129 -26.754 51.129 C -26.754 53.129 -26.284 54.989 -25.464 56.619 L -21.484 53.529 Z"
                    fill="#FBBC05"
                  />
                  <path
                    d="M -14.754 43.769 C -12.984 43.769 -11.404 44.379 -10.154 45.579 L -6.714 42.139 C -8.804 40.189 -11.514 39.019 -14.754 39.019 C -19.444 39.019 -23.494 41.719 -25.464 45.639 L -21.484 48.729 C -20.534 45.879 -17.884 43.769 -14.754 43.769 Z"
                    fill="#EA4335"
                  />
                </g>
              </svg>
              Sign up with Google
            </button>
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-200 dark:border-slate-700" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="bg-white dark:bg-slate-800 px-2 text-slate-500 dark:text-slate-400">
                  Or sign up with email
                </span>
              </div>
            </div>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="col-span-1 md:col-span-2">
                  <label
                    className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1"
                    htmlFor="name"
                  >
                    Full Name
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <span className="material-symbols-outlined text-[20px]">
                        person
                      </span>
                    </div>
                    <input
                      className="block w-full pl-10 rounded-lg border-slate-300 bg-slate-50 dark:bg-slate-900/50 dark:border-slate-600 dark:text-white dark:placeholder-slate-500 focus:border-primary focus:ring-primary sm:text-sm py-2.5"
                      id="name"
                      placeholder="John Doe"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                    />
                  </div>
                </div>
                <div className="col-span-1 md:col-span-2">
                  <label
                    className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1"
                    htmlFor="email"
                  >
                    Email Address
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <span className="material-symbols-outlined text-[20px]">
                        mail
                      </span>
                    </div>
                    <input
                      className="block w-full pl-10 rounded-lg border-slate-300 bg-slate-50 dark:bg-slate-900/50 dark:border-slate-600 dark:text-white dark:placeholder-slate-500 focus:border-primary focus:ring-primary sm:text-sm py-2.5"
                      id="email"
                      placeholder="student@unn.edu.ng (preferred)"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>
                </div>
                <div className="col-span-1 md:col-span-2">
                  <label
                    className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1"
                    htmlFor="phone"
                  >
                    Phone Number
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <span className="material-symbols-outlined text-[20px]">
                        phone
                      </span>
                    </div>
                    <input
                      className="block w-full pl-10 rounded-lg border-slate-300 bg-slate-50 dark:bg-slate-900/50 dark:border-slate-600 dark:text-white dark:placeholder-slate-500 focus:border-primary focus:ring-primary sm:text-sm py-2.5"
                      id="phone"
                      placeholder="080..."
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>
                </div>
                <div>
                  <label
                    className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1"
                    htmlFor="department"
                  >
                    Department
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <span className="material-symbols-outlined text-[20px]">
                        school
                      </span>
                    </div>
                    <input
                      className="block w-full pl-10 rounded-lg border-slate-300 bg-slate-50 dark:bg-slate-900/50 dark:border-slate-600 dark:text-white dark:placeholder-slate-500 focus:border-primary focus:ring-primary sm:text-sm py-2.5"
                      id="department"
                      placeholder="e.g. Microbiology"
                      type="text"
                      name="department"
                      value={formData.department}
                      onChange={handleChange}
                    />
                  </div>
                </div>
                <div>
                  <label
                    className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1"
                    htmlFor="level"
                  >
                    Level
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <span className="material-symbols-outlined text-[20px]">
                        stairs
                      </span>
                    </div>
                    <select
                      className="block w-full pl-10 rounded-lg border-slate-300 bg-slate-50 dark:bg-slate-900/50 dark:border-slate-600 dark:text-white dark:placeholder-slate-500 focus:border-primary focus:ring-primary sm:text-sm py-2.5"
                      id="level"
                      name="level"
                      value={formData.level}
                      onChange={handleChange}
                    >
                      <option value="">Select Level</option>
                      <option value={100}>100L</option>
                      <option value={200}>200L</option>
                      <option value={300}>300L</option>
                      <option value={400}>400L</option>
                      <option value={500}>500L+</option>
                      <option value="pg">Postgraduate</option>
                    </select>
                  </div>
                </div>
                <div className="col-span-1 md:col-span-2">
                  <label
                    className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1"
                    htmlFor="password"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <span className="material-symbols-outlined text-[20px]">
                        lock
                      </span>
                    </div>
                    <input
                      className="block w-full pl-10 rounded-lg border-slate-300 bg-slate-50 dark:bg-slate-900/50 dark:border-slate-600 dark:text-white dark:placeholder-slate-500 focus:border-primary focus:ring-primary sm:text-sm py-2.5"
                      id="password"
                      placeholder="••••••••"
                      type="password"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                    />
                  </div>
                </div>
                <div className="col-span-1 md:col-span-2">
                  <label
                    className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1"
                    htmlFor="password_confirmation"
                  >
                    Confirm Password
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <span className="material-symbols-outlined text-[20px]">
                        lock_reset
                      </span>
                    </div>
                    <input
                      className="block w-full pl-10 rounded-lg border-slate-300 bg-slate-50 dark:bg-slate-900/50 dark:border-slate-600 dark:text-white dark:placeholder-slate-500 focus:border-primary focus:ring-primary sm:text-sm py-2.5"
                      id="password_confirmation"
                      placeholder="••••••••"
                      type="password"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                    />
                  </div>
                </div>
              </div>
              <div className="flex items-start mt-4">
                <div className="flex h-5 items-center">
                  <input
                    className="h-4 w-4 rounded border-slate-300 text-primary focus:ring-primary dark:border-slate-600 dark:bg-slate-900"
                    id="terms"
                    type="checkbox"
                  />
                </div>
                <div className="ml-3 text-sm">
                  <label
                    className="font-medium text-slate-700 dark:text-slate-300"
                    htmlFor="terms"
                  >
                    I agree to the{" "}
                    <a className="text-primary hover:text-sky-500" href="#">
                      Terms of Service
                    </a>{" "}
                    and{" "}
                    <a className="text-primary hover:text-sky-500" href="#">
                      Privacy Policy
                    </a>
                  </label>
                </div>
              </div>

              {error && (
              <p className="text-red-500 text-sm mt-2">{error}</p>
              )}

              <button
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-bold text-white bg-primary hover:bg-sky-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-all mt-6"
                type="submit"
              >
                Create Account
              </button>
            </form>
            <p className="mt-8 text-center text-sm text-slate-600 dark:text-slate-400">
              Already have an account?
              <Link className="font-bold text-primary hover:text-sky-500" to="/login">
                Log in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</>
      }
      
      <Footer />
    </div>
  );
}

export default Signup;
