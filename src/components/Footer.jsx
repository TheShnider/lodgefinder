function Footer({ loginPage = false }) {
  if (loginPage) {
    // Login page footer (simpler version)
    return (
      <footer className="bg-white border-t border-slate-200 pt-8 pb-8 dark:bg-background-dark dark:border-slate-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded bg-primary text-white text-xs">
                <span className="material-symbols-outlined text-[16px]">
                  home_work
                </span>
              </div>
              <span className="text-sm font-bold text-slate-900 dark:text-white">
                UNN Lodge Finder
              </span>
            </div>
            <p className="text-sm text-slate-400">
              © 2023 UNN Lodge Finder. All rights reserved.
            </p>
            <div className="flex gap-4">
              <a
                className="text-slate-400 hover:text-primary transition-colors"
                href="#"
              >
                Terms
              </a>
              <a
                className="text-slate-400 hover:text-primary transition-colors"
                href="#"
              >
                Privacy
              </a>
              <a
                className="text-slate-400 hover:text-primary transition-colors"
                href="#"
              >
                Help
              </a>
            </div>
          </div>
        </div>
      </footer>
    );
  }

  // Full footer for other pages
  return (
    <footer className="bg-white border-t border-slate-200 pt-16 pb-8 dark:bg-background-dark dark:border-slate-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-5">
          <div className="col-span-2 lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white">
                <span className="material-symbols-outlined">home_work</span>
              </div>
              <span className="text-xl font-bold text-slate-900 dark:text-white">
                UNN Lodge Finder
              </span>
            </div>
            <p className="max-w-sm text-sm text-slate-500 dark:text-slate-400">
              The easiest way for University of Nigeria, Nsukka students to
              find off-campus accommodation. Safe, fast, and verified.
            </p>
          </div>
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
              Company
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  className="text-sm text-slate-500 hover:text-primary dark:text-slate-400"
                  href="#"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  className="text-sm text-slate-500 hover:text-primary dark:text-slate-400"
                  href="#"
                >
                  Careers
                </a>
              </li>
              <li>
                <a
                  className="text-sm text-slate-500 hover:text-primary dark:text-slate-400"
                  href="#"
                >
                  Blog
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
              Support
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  className="text-sm text-slate-500 hover:text-primary dark:text-slate-400"
                  href="#"
                >
                  Help Center
                </a>
              </li>
              <li>
                <a
                  className="text-sm text-slate-500 hover:text-primary dark:text-slate-400"
                  href="#"
                >
                  Safety Tips
                </a>
              </li>
              <li>
                <a
                  className="text-sm text-slate-500 hover:text-primary dark:text-slate-400"
                  href="#"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
              Legal
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  className="text-sm text-slate-500 hover:text-primary dark:text-slate-400"
                  href="#"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  className="text-sm text-slate-500 hover:text-primary dark:text-slate-400"
                  href="#"
                >
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-16 border-t border-slate-100 pt-8 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-400">
            © 2023 UNN Lodge Finder. All rights reserved.
          </p>
          <div className="flex gap-4">
            <a
              className="text-slate-400 hover:text-primary transition-colors"
              href="#"
            >
              <span className="sr-only">Facebook</span>
              <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
              </svg>
            </a>
            <a
              className="text-slate-400 hover:text-primary transition-colors"
              href="#"
            >
              <span className="sr-only">Twitter</span>
              <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
