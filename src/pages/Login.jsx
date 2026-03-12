import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";

function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
        const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        // Store token (optional)
        localStorage.setItem("token", data.token);
        // Navigate to student dashboard
        navigate("/SDashboard");
      } else {
        setError(data.msg || "Login failed");
      }
    } catch (err) {
      console.error(err);
      setError("Network error. Make sure backend is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Header loginPage={true} />
      <main className="flex-grow flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative bg-slate-50 dark:bg-background-dark">
        <div className="absolute top-0 left-0 w-full h-96 bg-primary/5 -skew-y-3 pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-blue-100 rounded-full blur-3xl opacity-50 dark:opacity-10 dark:bg-blue-900 pointer-events-none translate-y-1/2 translate-x-1/2" />
        <div className="w-full max-w-md space-y-8 relative z-10">
          <div className="bg-white dark:bg-slate-800 p-8 sm:p-10 rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-black/30 border border-slate-100 dark:border-slate-700">
            <div className="text-center mb-8">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-primary dark:bg-primary/20 mb-4">
                <span className="material-symbols-outlined text-2xl">lock</span>
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                Welcome Back
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                Enter your details to access your lodge dashboard.
              </p>
            </div>

            {/* Display error message */}
            {error && (
              <div className="mb-4 text-red-500 text-sm font-medium">{error}</div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium leading-6 text-slate-900 dark:text-slate-200"
                >
                  Email address or Username
                </label>
                <div className="mt-2 relative">
                  <input
                    name="email"
                    type="email"
                    required
                    placeholder="student@unn.edu.ng"
                    value={formData.email}
                    onChange={handleChange}
                    className="block w-full rounded-lg border-0 py-3 pl-10 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6 dark:bg-slate-900 dark:ring-slate-700 dark:text-white dark:placeholder:text-slate-500 transition-shadow duration-200 ease-in-out"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="block text-sm font-medium leading-6 text-slate-900 dark:text-slate-200"
                >
                  Password
                </label>
                <div className="mt-2 relative">
                  <input
                    name="password"
                    type="password"
                    required
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={handleChange}
                    className="block w-full rounded-lg border-0 py-3 pl-10 pr-10 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6 dark:bg-slate-900 dark:ring-slate-700 dark:text-white dark:placeholder:text-slate-500 transition-shadow duration-200 ease-in-out"
                  />
                </div>
              </div>

              <div>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex w-full justify-center rounded-lg bg-primary px-3 py-3 text-sm font-bold text-white shadow-sm hover:bg-sky-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-all shadow-primary/20"
                >
                  {loading ? "Logging in..." : "Log in"}
                </button>
              </div>
            </form>

            <p className="mt-8 text-center text-sm text-slate-500 dark:text-slate-400">
              Are you a Lodge Owner?{" "}
              <Link
                to="/CLogin"
                className="font-semibold text-primary hover:text-sky-600"
              >
                Login here
              </Link>
            </p>
          </div>
        </div>
      </main>
      <Footer loginPage={true} />
    </>
  );
}

export default Login;