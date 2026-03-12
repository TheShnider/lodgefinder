import { useNavigate, Link } from "react-router-dom";

function SDashboard () {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token"); // remove token
    navigate("/login");               // go to login page
  };
    return (
        <div className="min-h-screen flex flex-col overflow-x-hidden">
        {
            <>
  {/* Sidebar Navigation */}
  <div className="flex flex-1">
  <aside className="hidden md:flex w-72 flex-col border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-[#152028] h-full shrink-0 transition-all duration-300">
    {/* Logo Area */}
    <div className="h-16 flex items-center px-6 border-b border-slate-100 dark:border-slate-800">
      <div className="flex items-center gap-2 text-slate-900 dark:text-white">
        <div className="size-8 text-primary">
          <svg
            fill="currentColor"
            viewBox="0 0 48 48"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M36.7273 44C33.9891 44 31.6043 39.8386 30.3636 33.69C29.123 39.8386 26.7382 44 24 44C21.2618 44 18.877 39.8386 17.6364 33.69C16.3957 39.8386 14.0109 44 11.2727 44C7.25611 44 4 35.0457 4 24C4 12.9543 7.25611 4 11.2727 4C14.0109 4 16.3957 8.16144 17.6364 14.31C18.877 8.16144 21.2618 4 24 4C26.7382 4 29.123 8.16144 30.3636 14.31C31.6043 8.16144 33.9891 4 36.7273 4C40.7439 4 44 12.9543 44 24C44 35.0457 40.7439 44 36.7273 44Z" />
          </svg>
        </div>
        <h1 className="text-lg font-bold tracking-tight">UNN Lodge Finder</h1>
      </div>
    </div>
    {/* User Mini Profile */}
    <div className="p-4">
      <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700">
        <div
          className="size-10 rounded-full bg-cover bg-center shrink-0"
          data-alt="Portrait of a male student smiling"
          style={{
            backgroundImage:
              'url("https://lh3.googleusercontent.com/aida-public/AB6AXuD789sLtlKXvJGLZOqFcWFczsEcKlpXLPmMt9iGSxNaHenOvTPV299ezDRip_pAQvENjm1rKDr9BLYt4hRcwUdUCk_Sz1FvMOPj-rbepYDawjvALn_LNzi9_mD1OwKgEZj4FISRY25WGpUeCPLE4mvu1NNxrMqPc2QWnIalfR1MWo6utiIdFXPDonezKx_L1wLK28b7e5SJY_jr-6-VPwtuMd7Chd7G_iHKTEyeskZ6nsb_IgwEe_oHM2WjSujirQC51nzgy9YwZn4")'
          }}
        />
        <div className="flex flex-col overflow-hidden">
          <h3 className="text-sm font-semibold truncate text-slate-900 dark:text-white">
            Ikenga Ifeanyi
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
            Computer Science
          </p>
        </div>
      </div>
    </div>
    {/* Navigation Links */}
    <nav className="flex-1 overflow-y-auto px-4 py-2 flex flex-col gap-1">
      <a
        className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-primary text-white shadow-md shadow-primary/20 group transition-all"
        href="#"
      >
        <span className="material-symbols-outlined fill text-[22px]">
          person
        </span>
        <span className="text-sm font-medium">My Profile</span>
      </a>
      <a
        className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors group"
        href="#"
      >
        <span className="material-symbols-outlined text-[22px] group-hover:text-primary transition-colors">
          assignment
        </span>
        <span className="text-sm font-medium">Inspections</span>
        <span className="ml-auto bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-[10px] font-bold px-1.5 py-0.5 rounded-full">
          2
        </span>
      </a>
      <a
        className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors group"
        href="#"
      >
        <span className="material-symbols-outlined text-[22px] group-hover:text-primary transition-colors">
          favorite
        </span>
        <span className="text-sm font-medium">Saved Lodges</span>
      </a>
      <a
        className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors group"
        href="#"
      >
        <span className="material-symbols-outlined text-[22px] group-hover:text-primary transition-colors">
          chat
        </span>
        <span className="text-sm font-medium">Messages</span>
      </a>
      <div className="my-4 border-t border-slate-200 dark:border-slate-800" />
      <a
        className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors group"
        href="#"
      >
        <span className="material-symbols-outlined text-[22px] group-hover:text-primary transition-colors">
          settings
        </span>
        <span className="text-sm font-medium">Settings</span>
      </a>
      <button
      onClick={handleLogout}
      className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-red-50 dark:hover:bg-red-900/10 hover:text-red-600 dark:hover:text-red-400 transition-colors group mt-auto mb-4"
    >
      <span className="material-symbols-outlined text-[22px]">logout</span>
      <span className="text-sm font-medium">Logout</span>
    </button>
    </nav>
  </aside>
  {/* Main Content Wrapper */}
  <main className="flex-1 flex flex-col min-w-0 bg-background-light dark:bg-background-dark overflow-hidden">
    {/* Top Navbar */}
    <header className="h-16 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-[#152028] px-4 md:px-8 flex items-center justify-between shrink-0 z-20 sticky top-0">
      {/* Mobile Menu Toggle (Visible only on mobile) */}
      <button className="md:hidden p-2 -ml-2 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg">
        <span className="material-symbols-outlined">menu</span>
      </button>
      {/* Search Bar */}
      <div className="hidden md:flex flex-1 max-w-md">
        <div className="relative w-full group">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors material-symbols-outlined text-[20px]">
            search
          </span>
          <input
            className="w-full h-10 pl-10 pr-4 rounded-lg bg-slate-100 dark:bg-slate-800 border-none text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-primary/50 transition-all"
            placeholder="Search lodges, locations..."
            type="text"
          />
        </div>
      </div>
      {/* Right Actions */}
      <div className="flex items-center gap-3 md:gap-4 ml-auto">
        <button className="relative p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 transition-colors">
          <span className="material-symbols-outlined text-[22px]">
            notifications
          </span>
          <span className="absolute top-2 right-2 size-2 bg-red-500 rounded-full border-2 border-white dark:border-[#152028]" />
        </button>
        <div className="h-8 w-px bg-slate-200 dark:bg-slate-700 hidden md:block" />
        {/* Profile Dropdown Trigger (visible on mobile instead of full sidebar) */}
        <button className="flex items-center gap-2 md:hidden">
          <div
            className="size-8 rounded-full bg-cover bg-center"
            data-alt="Student profile"
            style={{
              backgroundImage:
                'url("https://lh3.googleusercontent.com/aida-public/AB6AXuB03IyLxRyPybFywIBLDa-5vP9TztXxINQd_e7mEipBzhD9K4DC1njj6x5mC4nwJ6QB5wJQhj7rBF3rccR2NSprhVzAsyi1DYa5P2T6Rr6V4WCjLW_0LZW6nRnW3jIhAmPQ9PIrud85OxEeaz7v1NQujLzXfXiAyrWtqj6XL-fc3cFFLJn3MkLMJq2Rz86TuXWfxSEH_RRcAbD1lT7K4l0wDF1OAAxqAbkJEigza2HTnlQNX-Xp65YZHs7CM734B6deLIfhd6FDKDs")'
            }}
          />
        </button>
        <div className="hidden md:flex flex-col text-right mr-2">
          <span className="text-xs font-semibold text-slate-900 dark:text-white">
            Ifeanyi I.
          </span>
          <span className="text-[10px] text-slate-500">Student</span>
        </div>
      </div>
    </header>
    {/* Scrollable Content */}
    <div className="flex-1 overflow-y-auto p-4 md:p-8 scroll-smooth">
      <div className="max-w-5xl mx-auto flex flex-col gap-8">
        {/* Page Title */}
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            My Profile
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            Manage your personal information, preferences, and view your lodge
            activities.
          </p>
        </div>
        {/* Profile Header Card */}
        <div className="bg-white dark:bg-[#152028] rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 md:p-8 flex flex-col md:flex-row gap-6 md:items-center relative overflow-hidden">
          {/* Decorative background accent */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
          <div className="relative shrink-0">
            <div
              className="size-24 md:size-32 rounded-full bg-slate-200 dark:bg-slate-700 border-4 border-white dark:border-[#152028] shadow-lg bg-cover bg-center"
              data-alt="Close up portrait of student"
              style={{
                backgroundImage:
                  'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBu1hMF3uX1-LfbFOLB87RksBMUSBK81VvJmwZ67qRyLwAZmkvS1b8HQiRDL9m_MyJ-U2CBmJ-vr5vdHGyFXb1fBl27tJuD_bCXFebg6sJ1_kA-Ds3HVhsp3n0jPMft1BZnF87kr2PNjZlxtRPZDjYzN8shxXOpqoYhQZZ_AwSIbbo5nbeluV7NypBUehDihPZXoMadMjQDeLizYnKm3yNsbVK9Fkry9gyDkp_Pbxron8eMEORRuQ_K6fNEn4hspKljNCAJFp-z3B4")'
              }}
            />
            <button
              className="absolute bottom-0 right-0 p-2 bg-primary text-white rounded-full hover:bg-primary-dark transition-colors shadow-md border-2 border-white dark:border-[#152028]"
              title="Upload new photo"
            >
              <span className="material-symbols-outlined text-[18px] leading-none">
                photo_camera
              </span>
            </button>
          </div>
          <div className="flex-1 flex flex-col gap-1 z-10">
            <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                Ikenga Ifeanyi
              </h3>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
                Verified Student
              </span>
            </div>
            <p className="text-slate-500 dark:text-slate-400 font-medium">
              Computer Science • 400 Level
            </p>
          </div>
          <div className="flex flex-row md:flex-col gap-3 z-10 mt-4 md:mt-0">
            <button className="flex-1 md:w-full inline-flex justify-center items-center gap-2 px-4 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors">
              <span className="material-symbols-outlined text-[18px]">
                share
              </span>
              Share Profile
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Personal Info Form */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            {/* Personal Information */}
            <div className="bg-white dark:bg-[#152028] rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-800/30">
                <h3 className="font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary">
                    person_outline
                  </span>
                  Personal Information
                </h3>
              </div>
              <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                <label className="flex flex-col gap-2">
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    First Name
                  </span>
                  <input
                    className="form-input rounded-lg border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:border-primary focus:ring-primary/20 h-11"
                    type="text"
                    defaultValue="Ikenga"
                  />
                </label>
                <label className="flex flex-col gap-2">
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    Last Name
                  </span>
                  <input
                    className="form-input rounded-lg border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:border-primary focus:ring-primary/20 h-11"
                    type="text"
                    defaultValue="Ifeanyi"
                  />
                </label>
                <label className="flex flex-col gap-2">
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    Email Address
                  </span>
                  <input
                    className="form-input rounded-lg border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:border-primary focus:ring-primary/20 h-11"
                    type="email"
                    defaultValue="ikengadan21@gmail.com"
                  />
                </label>
                <label className="flex flex-col gap-2">
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    Phone Number
                  </span>
                  <input
                    className="form-input rounded-lg border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:border-primary focus:ring-primary/20 h-11"
                    type="tel"
                    defaultValue="+234 916 140 3269"
                  />
                </label>
                <label className="flex flex-col gap-2 md:col-span-2">
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    Bio
                  </span>
                  <textarea
                    className="form-textarea rounded-lg border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:border-primary focus:ring-primary/20 min-h-[100px] resize-none"
                    placeholder="Write a short bio about yourself..."
                    defaultValue={
                      "Looking for a self-contained apartment close to Green House area. Quiet environment preferred for study."
                    }
                  />
                </label>
              </div>
              <div className="px-6 py-4 bg-slate-50 dark:bg-slate-800/30 border-t border-slate-100 dark:border-slate-800 flex justify-end">
                <button className="px-5 py-2.5 bg-primary hover:bg-primary-dark text-white rounded-lg font-medium text-sm transition-colors shadow-sm shadow-primary/30">
                  Save Changes
                </button>
              </div>
            </div>
            {/* Academic Details (Read Only Example) */}
            <div className="bg-white dark:bg-[#152028] rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-800/30">
                <h3 className="font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary">
                    school
                  </span>
                  Academic Details
                </h3>
                <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">
                  Read Only
                </span>
              </div>
              <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    Faculty
                  </span>
                  <p className="text-slate-900 dark:text-white font-medium">
                    Physical Sciences
                  </p>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    Department
                  </span>
                  <p className="text-slate-900 dark:text-white font-medium">
                    Computer Science
                  </p>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    Level
                  </span>
                  <p className="text-slate-900 dark:text-white font-medium">
                    400 L
                  </p>
                </div>
              </div>
            </div>
          </div>
          {/* Right Column: Dashboard Widgets */}
          <div className="flex flex-col gap-6">
            {/* Recent Inspections Widget */}
            <div className="bg-white dark:bg-[#152028] rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 flex flex-col h-fit">
              <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
                <h3 className="font-semibold text-slate-900 dark:text-white">
                  Active Inspections
                </h3>
                <a
                  className="text-sm text-primary hover:text-primary-dark font-medium"
                  href="#"
                >
                  View All
                </a>
              </div>
              <div className="p-2">
                {/* Item 1 */}
                <div className="flex items-center gap-3 p-3 hover:bg-slate-50 dark:hover:bg-slate-800/50 rounded-lg transition-colors cursor-pointer group">
                  <div
                    className="size-12 rounded-lg bg-slate-200 dark:bg-slate-700 bg-cover bg-center shrink-0"
                    data-alt="Small thumbnail of a lodge"
                    style={{
                      backgroundImage:
                        'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDsoGHVkzroex_3ZZ6hVeAPvzMzc6wuRWRmy72RgpMmM_2u-g1Za9ufZu-Z6go4ddA_YZuKll5SlXVXfX8JMRCUmpbXzC1MMHiETq1CYXvsh0CfFSP98EpuiIeZfzbJkEJOJ-NaBX8gkEsezwE_rrzqs8y-LCmmlk_PK5cZrVtd_VYnfpkmete97ogRJubOZatIWHzL6QruXN4qxe4i_7IcOyyuqmw0oUjNf9tC-dHiyJhBcJ7WO_zv1j2ZjHeNYUx1WZk4emtQhpI")'
                    }}
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-semibold text-slate-900 dark:text-white truncate group-hover:text-primary transition-colors">
                      Hilltop Villa
                    </h4>
                    <div className="flex items-center gap-1 text-xs text-slate-500 mt-0.5">
                      <span className="material-symbols-outlined text-[14px]">
                        calendar_month
                      </span>
                      <span>Tomorrow, 10:00 AM</span>
                    </div>
                  </div>
                  <div className="shrink-0">
                    <span className="px-2 py-1 rounded-md text-[10px] font-bold bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400">
                      PENDING
                    </span>
                  </div>
                </div>
                {/* Item 2 */}
                <div className="flex items-center gap-3 p-3 hover:bg-slate-50 dark:hover:bg-slate-800/50 rounded-lg transition-colors cursor-pointer group border-t border-slate-50 dark:border-slate-800/50">
                  <div
                    className="size-12 rounded-lg bg-slate-200 dark:bg-slate-700 bg-cover bg-center shrink-0"
                    data-alt="Small thumbnail of a lodge"
                    style={{
                      backgroundImage:
                        'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBDH5zjcd6alun0eAXbjE3KO7dCuHxwpM9HObLfFABhNeHFNAQl7Kd57gKFcgyLKPw2SPLDoUVHAClJD7JDCrSSLpoXsvnizHexqOMH5Wzaqf9-tzXMJTdKuLhtHLCJYHD9Zbhj2HJx8U7AfrQ4VuvJeDoRVguTNGo7srSx8I9XAHnm9dJh6LHatyQbA2zyKpmI-Tpy7d3ivr8fdt04YsnwOYrCpEKZfbZs8dhF_52lqNAtUVFT43-rViU4sMeqKfP6B1nG69z42RU")'
                    }}
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-semibold text-slate-900 dark:text-white truncate group-hover:text-primary transition-colors">
                      Zik's Flats A
                    </h4>
                    <div className="flex items-center gap-1 text-xs text-slate-500 mt-0.5">
                      <span className="material-symbols-outlined text-[14px]">
                        calendar_month
                      </span>
                      <span>Oct 24, 2:00 PM</span>
                    </div>
                  </div>
                  <div className="shrink-0">
                    <span className="px-2 py-1 rounded-md text-[10px] font-bold bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">
                      DONE
                    </span>
                  </div>
                </div>
              </div>
            </div>
            {/* Saved Lodges Preview */}
            <div className="bg-white dark:bg-[#152028] rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 flex flex-col h-fit">
              <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
                <h3 className="font-semibold text-slate-900 dark:text-white">
                  Saved Lodges
                </h3>
                <a
                  className="text-sm text-primary hover:text-primary-dark font-medium"
                  href="#"
                >
                  View All
                </a>
              </div>
              <div className="p-4 grid grid-cols-1 gap-4">
                {/* Card 1 */}
                <div className="group relative rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700">
                  <div
                    className="aspect-[16/9] w-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                    data-alt="Modern interior of a student apartment"
                    style={{
                      backgroundImage:
                        'url("https://lh3.googleusercontent.com/aida-public/AB6AXuD03wpgydLScQ8wGRqq70klxeA6ylTd_uSD6Tef2Gv8WQ8BzmuKkxt6jKPiXqFwtQARaGQsnMhR6bsRB0th6eiGyGR2QIQAVhbJcPXTNCqfZE2jaecqb6kkkffHkvTgj4p5tGdpi2bn48t2JlgD6VlblzOZMQeYPY7F6wi9ge9E5prva1zJIwXU7JXPNQ2qHP_BTo8Vzxs4lyFhrvP5b9s8Pe7xMXNO4YY7vFfqlIc6EcIWVASl5asNPAhKn96HzX16nOkjI5wYdDI")'
                    }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60" />
                    <div className="absolute top-2 right-2">
                      <button className="size-8 flex items-center justify-center rounded-full bg-white/90 text-red-500 shadow-sm hover:scale-110 transition-transform">
                        <span className="material-symbols-outlined text-[18px] fill">
                          favorite
                        </span>
                      </button>
                    </div>
                    <div className="absolute bottom-3 left-3 text-white">
                      <h4 className="font-bold text-sm">Sunrise Villa</h4>
                      <p className="text-xs text-slate-200 flex items-center gap-1">
                        <span className="material-symbols-outlined text-[12px]">
                          location_on
                        </span>{" "}
                        Odenigbo
                      </p>
                    </div>
                  </div>
                  <div className="p-3 bg-white dark:bg-slate-800 flex justify-between items-center">
                    <span className="text-primary font-bold text-sm">
                      ₦150k{" "}
                      <span className="text-xs font-normal text-slate-500">
                        / yr
                      </span>
                    </span>
                    <Link to="/lodgedetails" className="text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-primary transition-colors">
                      Details →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            {/* Notification Preferences (Mini) */}
            <div className="bg-primary/5 dark:bg-primary/10 rounded-xl border border-primary/20 p-5">
              <h3 className="font-semibold text-slate-900 dark:text-white text-sm mb-3">
                Notifications
              </h3>
              <div className="space-y-3">
                <label className="flex items-center justify-between cursor-pointer group">
                  <span className="text-sm text-slate-600 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-slate-200 transition-colors">
                    New lodge alerts
                  </span>
                  <div className="relative inline-flex h-5 w-9 items-center rounded-full bg-primary transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2">
                    <span className="translate-x-5 inline-block h-3 w-3 transform rounded-full bg-white transition-transform" />
                  </div>
                </label>
                <label className="flex items-center justify-between cursor-pointer group">
                  <span className="text-sm text-slate-600 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-slate-200 transition-colors">
                    Inspection updates
                  </span>
                  <div className="relative inline-flex h-5 w-9 items-center rounded-full bg-primary transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2">
                    <span className="translate-x-5 inline-block h-3 w-3 transform rounded-full bg-white transition-transform" />
                  </div>
                </label>
              </div>
            </div>
          </div>
        </div>
        {/* Footer area */}
        <div className="py-6 border-t border-slate-200 dark:border-slate-800 text-center md:text-left">
          <p className="text-sm text-slate-400">
            © 2023 UNN Lodge Finder. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  </main>
  </div>
</>
        }
        </div>
    )
}

export default SDashboard;