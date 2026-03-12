import { Link } from "react-router-dom";
import LoginHeader from "../components/LoginHeader";

function Inspection() {
  return (
    <>
    <LoginHeader />
  {/* Main Content */}
  <div className="layout-container flex flex-col justify-center py-5 lg:py-12 px-4">
    <div className="layout-content-container flex flex-col max-w-[800px] w-full mx-auto flex-1">
      {/* Success Card */}
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-100 dark:border-slate-700 overflow-hidden">
        {/* Hero Section */}
        <div className="flex flex-col items-center gap-6 px-4 py-10 md:px-12 text-center border-b border-slate-100 dark:border-slate-700">
          <div className="size-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center text-green-600 dark:text-green-400">
            <span className="material-symbols-outlined text-[48px]">
              check_circle
            </span>
          </div>
          <div className="flex flex-col gap-2">
            <h1 className="text-slate-900 dark:text-white tracking-tight text-2xl md:text-3xl font-bold leading-tight">
              Request Sent Successfully!
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-base font-normal leading-normal max-w-[600px] mx-auto">
              We have received your inspection request for{" "}
              <strong>Sunrise Lodge</strong>. The caretaker has been notified
              and will review your request shortly.
            </p>
          </div>
        </div>
        {/* Content Grid (Timeline + Details) */}
        <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-100 dark:divide-slate-700">
          {/* Timeline Section */}
          <div className="p-6 md:p-8 bg-slate-50/50 dark:bg-slate-800/50">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">
              Request Progress
            </h3>
            <div className="grid grid-cols-[32px_1fr] gap-x-4">
              {/* Step 1 */}
              <div className="flex flex-col items-center gap-1 pt-1">
                <span className="material-symbols-outlined text-primary text-[24px]">
                  check_circle
                </span>
                <div className="w-[2px] bg-primary h-full min-h-[40px]" />
              </div>
              <div className="flex flex-col pb-8">
                <p className="text-slate-900 dark:text-white text-base font-medium leading-normal">
                  Request Submitted
                </p>
                <p className="text-slate-500 dark:text-slate-400 text-sm font-normal">
                  Oct 24, 2023 • 09:42 AM
                </p>
              </div>
              {/* Step 2 */}
              <div className="flex flex-col items-center gap-1">
                <span className="material-symbols-outlined text-primary text-[24px]">
                  schedule
                </span>
                <div className="w-[2px] bg-slate-200 dark:bg-slate-600 h-full min-h-[40px]" />
              </div>
              <div className="flex flex-col pb-8">
                <p className="text-slate-900 dark:text-white text-base font-medium leading-normal">
                  Caretaker Review
                </p>
                <p className="text-primary text-sm font-medium">
                  Pending Approval
                </p>
                <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
                  Typical response time: 2-4 hours
                </p>
              </div>
              {/* Step 3 */}
              <div className="flex flex-col items-center gap-1">
                <span className="material-symbols-outlined text-slate-300 dark:text-slate-600 text-[24px]">
                  event_available
                </span>
              </div>
              <div className="flex flex-col">
                <p className="text-slate-400 dark:text-slate-500 text-base font-medium leading-normal">
                  Confirmation
                </p>
                <p className="text-slate-400 dark:text-slate-500 text-sm font-normal">
                  Awaiting review
                </p>
              </div>
            </div>
          </div>
          {/* Details Section */}
          <div className="p-6 md:p-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Request Details
              </h3>
              <span className="inline-flex items-center rounded-full bg-yellow-50 dark:bg-yellow-900/20 px-2 py-1 text-xs font-medium text-yellow-800 dark:text-yellow-300 ring-1 ring-inset ring-yellow-600/20">
                Pending
              </span>
            </div>
            <div className="flex flex-col gap-4">
              {/* Image Thumbnail */}
              <div
                className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-lg mb-2 border border-slate-100 dark:border-slate-700"
                data-alt="Exterior view of Sunrise Lodge showing a modern 3-story building with balconies"
                style={{
                  backgroundImage:
                    'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAFmTR_c2b-sP5B1Gq6akUHPRcAMy7j0v-BeS85PSE_fhywvsaTWQsJSjtHozI0IjDzzgvE64walSWYWfIKMXJ0vFUg_7BIdRIxOH3NTBgub4kWNJ9LMeNB8pMJZ3ebZyyjvUdyc-YgOSErjOReNI7tGIBhj-LQC1ivRK-rj14krVNOZEHwyVSXcNAmrjtKs4aW8XwpEFrwfGDbj0EtiqaNAvmxLjGieE0Xwop-PxRpCVYm0341aSWMJ9iS2_1tzzEgMYAErr1LjNw")'
                }}
              ></div>
              <div className="grid grid-cols-2 gap-y-4 gap-x-2">
                <div className="flex flex-col gap-1">
                  <p className="text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wider font-semibold">
                    Lodge Name
                  </p>
                  <p className="text-slate-900 dark:text-white text-sm font-medium">
                    Sunrise Lodge
                  </p>
                </div>
                <div className="flex flex-col gap-1">
                  <p className="text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wider font-semibold">
                    Request ID
                  </p>
                  <p className="text-slate-900 dark:text-white text-sm font-medium font-mono">
                    REQ-2991
                  </p>
                </div>
                <div className="flex flex-col gap-1">
                  <p className="text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wider font-semibold">
                    Requested Date
                  </p>
                  <p className="text-slate-900 dark:text-white text-sm font-medium">
                    Oct 26, 2023
                  </p>
                </div>
                <div className="flex flex-col gap-1">
                  <p className="text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wider font-semibold">
                    Time
                  </p>
                  <p className="text-slate-900 dark:text-white text-sm font-medium">
                    10:00 AM
                  </p>
                </div>
                <div className="flex flex-col gap-1 col-span-2">
                  <p className="text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wider font-semibold">
                    Notifications
                  </p>
                  <div className="flex items-center gap-2 text-slate-900 dark:text-white text-sm">
                    <span className="material-symbols-outlined text-[16px] text-slate-400">
                      mail
                    </span>
                    student@unn.edu.ng
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Footer Actions */}
        <div className="bg-slate-50 dark:bg-slate-900/50 px-6 py-6 border-t border-slate-100 dark:border-slate-700 flex flex-col sm:flex-row gap-3 justify-center items-center">
          <button className="flex w-full sm:w-auto min-w-[160px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-6 bg-primary hover:bg-sky-600 transition-colors text-white text-sm font-bold leading-normal tracking-[0.015em]">
            View My Requests
          </button>
          <Link to="/SDashboard">
          <button className="flex w-full sm:w-auto min-w-[160px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-6 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors text-slate-700 dark:text-slate-200 text-sm font-bold leading-normal tracking-[0.015em]">
            Return to Home
          </button>
          </Link>
        </div>
      </div>
      {/* Help text */}
      <div className="mt-8 text-center">
        <p className="text-slate-500 dark:text-slate-400 text-sm">
          Have questions?{" "}
          <a className="text-primary hover:underline font-medium" href="#">
            Contact Support
          </a>{" "}
          or call the caretaker directly from the lodge page.
        </p>
      </div>
    </div>
  </div>
</>
    );
}

export default Inspection;