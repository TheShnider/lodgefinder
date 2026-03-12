import { Link } from "react-router-dom";

function LoginHeader() {
  return (
    <header className="flex items-center justify-between whitespace-nowrap px-4 py-3 lg:px-10">
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-4">
          <div className="size-8 text-primary">
            <svg
              fill="none"
              viewBox="0 0 48 48"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M24 45.8096C19.6865 45.8096 15.4698 44.5305 11.8832 42.134C8.29667 39.7376 5.50128 36.3314 3.85056 32.3462C2.19985 28.361 1.76794 23.9758 2.60947 19.7452C3.451 15.5145 5.52816 11.6284 8.57829 8.5783C11.6284 5.52817 15.5145 3.45101 19.7452 2.60948C23.9758 1.76795 28.361 2.19986 32.3462 3.85057C36.3314 5.50129 39.7376 8.29668 42.134 11.8833C44.5305 15.4698 45.8096 19.6865 45.8096 24L24 24L24 45.8096Z"
                fill="currentColor"
              />
            </svg>
          </div>
          <h2 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] hidden sm:block">
            LodgeFinder UNN
          </h2>
        </div>
        <label className="hidden md:flex flex-col min-w-40 h-10 max-w-64">
          <div className="flex w-full flex-1 items-stretch rounded-lg h-full">
            <div className="text-slate-500 dark:text-slate-400 flex border-none bg-slate-100 dark:bg-slate-800 items-center justify-center pl-4 rounded-l-lg border-r-0">
              <span className="material-symbols-outlined text-[24px]">
                search
              </span>
            </div>
            <input
              className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg rounded-l-none text-slate-900 dark:text-white focus:outline-0 focus:ring-0 border-none bg-slate-100 dark:bg-slate-800 h-full placeholder:text-slate-500 dark:placeholder:text-slate-400 px-4 pl-2 text-sm font-normal leading-normal"
              placeholder="Search lodges..."
            />
          </div>
        </label>
      </div>
      <div className="flex flex-1 justify-end gap-4 lg:gap-8">
        <div className="hidden lg:flex items-center gap-6">
          <Link 
            className="text-slate-900 dark:text-white text-sm font-medium hover:text-primary transition-colors"
            to="/SDashboard"
          >
            Home
          </Link>
          <Link
            className="text-slate-900 dark:text-white text-sm font-medium hover:text-primary transition-colors"
            to="/lodges"
          >
            Lodges
          </Link>
          <Link
            className="text-slate-900 dark:text-white text-sm font-medium hover:text-primary transition-colors"
            to="/my-requests"
          >
            My Requests
          </Link>
          <Link
            className="text-slate-900 dark:text-white text-sm font-medium hover:text-primary transition-colors"
            to="/saved"
          >
            Saved
          </Link>
        </div>
        <div className="flex gap-2 items-center">
          <div
            className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 ring-2 ring-offset-2 ring-primary/20 dark:ring-offset-background-dark"
            data-alt="User profile avatar showing a smiling student"
            style={{
              backgroundImage:
                'url("https://lh3.googleusercontent.com/aida-public/AB6AXuC5jo-1uo77OxpeVU_DgZqE-6eGa7JqxYTTAiTrpMvZNB7TaIYxzd9n7n9tyb3c57iH8iXwk_cjVqrmf8ix9weLIiqZxzCcsztIGLY1im8I1xZPXnfOnmYFppeLYIV7848BZehpPSD_13S0xN5G0CDkvBmzl0z-P-ZEBroH2S4uuD-EyXbzAirfSp-MhtFTJv8I5i0wRKAS8ji7CZCgTqRy-ElKdAjyYGbI03VhTIUz6t7ZfS2xFjyKtQSHCHCBj4YNt6M0_bIsiNI")'
            }}
          />
        </div>
      </div>
     </header>
  );
}

export default LoginHeader;