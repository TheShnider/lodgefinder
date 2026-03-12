import { Link } from "react-router-dom";

function CTA() {
    return (
          <section className="bg-background-light py-20 dark:bg-background-dark">
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
      <div className="overflow-hidden rounded-3xl bg-slate-900 px-6 py-16 shadow-2xl sm:px-16 lg:flex lg:items-center lg:justify-between lg:px-20 dark:bg-slate-800">
        <div className="text-center lg:text-left">
          <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
            Are you a Lodge Owner?
          </h2>
          <p className="mt-4 max-w-xl text-lg text-slate-300">
            List your property on UNN Lodge Finder today and reach thousands of
            students instantly.
          </p>
        </div>
        <div className="mt-10 flex items-center justify-center gap-4 lg:mt-0">
            
          <Link to="/CSignup">
            <button className="rounded-lg bg-primary px-8 py-3 text-base font-bold text-white hover:bg-sky-600 transition-colors">
              List Your Lodge
            </button>
          </Link>
        </div>
      </div>
    </div>
  </section>
    );
}

export default CTA;