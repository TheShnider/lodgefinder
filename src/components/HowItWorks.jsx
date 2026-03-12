function HowItWorks() {
    return (
        <section className="border-y border-slate-200 bg-white py-20 dark:border-slate-800 dark:bg-background-dark">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="mb-16 flex flex-col items-center text-center">
        <span className="mb-2 rounded-full bg-blue-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary dark:bg-primary/20">
          Process
        </span>
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          How It Works
        </h2>
      </div>
      <div className="relative">
        {/* Connecting Line (Desktop) */}
        <div className="absolute left-0 top-1/2 hidden h-0.5 w-full -translate-y-1/2 bg-slate-100 lg:block dark:bg-slate-800" />
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          {/* Step 1 */}
          <div className="relative flex flex-col items-center text-center">
            <div className="relative z-10 mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-lg ring-4 ring-slate-50 dark:bg-slate-800 dark:ring-slate-900">
              <span className="material-symbols-outlined text-4xl text-primary">
                search
              </span>
              <div className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full bg-slate-900 text-sm font-bold text-white dark:bg-primary">
                1
              </div>
            </div>
            <h3 className="mb-2 text-xl font-bold text-slate-900 dark:text-white">
              Search
            </h3>
            <p className="max-w-xs text-slate-600 dark:text-slate-400">
              Filter by price, location, and amenities to find lodges that fit
              your needs.
            </p>
          </div>
          {/* Step 2 */}
          <div className="relative flex flex-col items-center text-center">
            <div className="relative z-10 mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-lg ring-4 ring-slate-50 dark:bg-slate-800 dark:ring-slate-900">
              <span className="material-symbols-outlined text-4xl text-primary">
                visibility
              </span>
              <div className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full bg-slate-900 text-sm font-bold text-white dark:bg-primary">
                2
              </div>
            </div>
            <h3 className="mb-2 text-xl font-bold text-slate-900 dark:text-white">
              Inspect
            </h3>
            <p className="max-w-xs text-slate-600 dark:text-slate-400">
              View detailed photos, videos, or schedule a physical tour with the
              agent.
            </p>
          </div>
          {/* Step 3 */}
          <div className="relative flex flex-col items-center text-center">
            <div className="relative z-10 mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-lg ring-4 ring-slate-50 dark:bg-slate-800 dark:ring-slate-900">
              <span className="material-symbols-outlined text-4xl text-primary">
                key
              </span>
              <div className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full bg-slate-900 text-sm font-bold text-white dark:bg-primary">
                3
              </div>
            </div>
            <h3 className="mb-2 text-xl font-bold text-slate-900 dark:text-white">
              Move In
            </h3>
            <p className="max-w-xs text-slate-600 dark:text-slate-400">
              Pay securely and get your keys. Welcome to your new home!
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
    );
}

export default HowItWorks;