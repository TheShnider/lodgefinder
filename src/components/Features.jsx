function Features() {
  return (
      <section className="bg-white py-20 dark:bg-background-dark">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="mb-16 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          Why Use UNN Lodge Finder?
        </h2>
        <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
          We are solving the housing crisis for UNN students, one lodge at a
          time.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        {/* Feature 1 */}
        <div className="group rounded-2xl bg-slate-50 p-8 transition-all hover:bg-slate-100 hover:shadow-lg dark:bg-slate-800/50 dark:hover:bg-slate-800">
          <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-primary dark:bg-primary/20">
            <span className="material-symbols-outlined text-3xl">
              sentiment_satisfied
            </span>
          </div>
          <h3 className="mb-3 text-xl font-bold text-slate-900 dark:text-white">
            Zero Stress
          </h3>
          <p className="text-slate-600 dark:text-slate-400">
            Forget walking under the sun searching for 'To Let' signs. Browse
            from your bed.
          </p>
        </div>
        {/* Feature 2 */}
        <div className="group rounded-2xl bg-slate-50 p-8 transition-all hover:bg-slate-100 hover:shadow-lg dark:bg-slate-800/50 dark:hover:bg-slate-800">
          <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-primary dark:bg-primary/20">
            <span className="material-symbols-outlined text-3xl">verified</span>
          </div>
          <h3 className="mb-3 text-xl font-bold text-slate-900 dark:text-white">
            Verified Listings
          </h3>
          <p className="text-slate-600 dark:text-slate-400">
            We physically verify every lodge listed to ensure you don't get
            scammed by fake agents.
          </p>
        </div>
        {/* Feature 3 */}
        <div className="group rounded-2xl bg-slate-50 p-8 transition-all hover:bg-slate-100 hover:shadow-lg dark:bg-slate-800/50 dark:hover:bg-slate-800">
          <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-primary dark:bg-primary/20">
            <span className="material-symbols-outlined text-3xl">
              connect_without_contact
            </span>
          </div>
          <h3 className="mb-3 text-xl font-bold text-slate-900 dark:text-white">
            Direct Contact
          </h3>
          <p className="text-slate-600 dark:text-slate-400">
            Connect directly with trusted caretakers and landlords. No hidden
            fees.
          </p>
        </div>
      </div>
    </div>
  </section>
    );
}

export default Features;