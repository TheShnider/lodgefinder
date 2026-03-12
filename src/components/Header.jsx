import { Link } from "react-router-dom";

function Header({ loginPage = false }) {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 dark:border-gray-800 bg-white/90 dark:bg-background-dark/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <span className="material-symbols-outlined">home_work</span>
          </div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
            UNN Lodge Finder
          </h1>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-sm font-medium ...">Home</Link>
          <Link to="/lodges" className="text-sm font-medium ...">Lodges</Link>
          <Link to="/about" className="text-sm font-medium ...">About Us</Link>
          <Link to="/contact" className="text-sm font-medium ...">Contact</Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-4">
          {loginPage ? (
            <>
              <span className="hidden md:block text-sm text-slate-500 dark:text-slate-400">
                Don't have an account?
              </span>
              <Link to="/signup">
                <button className="flex items-center justify-center rounded-lg border border-primary text-primary px-4 py-2 text-sm font-bold hover:bg-primary hover:text-white transition-colors">
                  Sign Up
                </button>
              </Link>
            </>
          ) : (
            <>
              <Link to="/login">
                <button className="hidden md:flex items-center justify-center rounded-lg px-4 py-2 text-sm font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                  Log In
                </button>
              </Link>
              <Link to="/CSignup">
                <button className="flex items-center justify-center rounded-lg bg-primary px-4 py-2 text-sm font-bold text-white hover:bg-sky-600 transition-colors shadow-sm shadow-primary/20">
                  List a Lodge
                </button>
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;
