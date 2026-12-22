import { Link, Outlet } from 'react-router-dom'

const bars = [38, 52, 30, 64, 46, 72, 58]

export default function AuthLayout() {
  return (
    <div className="min-h-screen bg-neutral-100 p-3 lg:p-4">
      <div className="flex min-h-[calc(100vh-1.5rem)] lg:min-h-[calc(100vh-2rem)]">

        {/* Left Side - Dark branding panel */}
        <aside className="hidden lg:flex lg:w-[55%] relative overflow-hidden rounded-4xl bg-[#2a2220] text-white flex-col">

          <p className="absolute top-10 left-12 text-[11px] text-white/60">
            Global payments made simple – online payment solutions for you.
          </p>

          {/* Soft glow behind the phone */}
          <div className="absolute left-1/2 top-[38%] -translate-x-1/2 -translate-y-1/2 w-md h-112 rounded-full border border-white/5" />
          <div className="absolute -bottom-24 left-1/3 w-96 h-96 rounded-full bg-orange-600/10 blur-3xl" />

          <div className="relative flex-1 flex flex-col items-center justify-start pt-[18%]">
            <h2 className="text-center text-6xl xl:text-7xl font-medium leading-[1.05] tracking-tight">
              Manage
              <br />
              your money
            </h2>

            {/* Phone mockup */}
            <div className="relative mt-10 w-60 xl:w-64 rotate-[-14deg] translate-x-2">
              <div className="rounded-[2.5rem] bg-black p-2 shadow-2xl shadow-black/60 ring-1 ring-white/10">
                <div className="relative rounded-4xl bg-neutral-100 overflow-hidden h-104 text-neutral-800">
                  {/* Dynamic island */}
                  <div className="absolute top-2 left-1/2 -translate-x-1/2 w-20 h-5 rounded-full bg-black" />

                  <div className="pt-12 px-5">
                    <p className="text-[9px] text-neutral-400">Week 4–10 July</p>
                    <p className="text-2xl font-semibold tracking-tight">
                      897.00<span className="text-xs align-top">$</span>
                    </p>

                    {/* Chart */}
                    <div className="mt-4 flex items-end gap-2 h-24 bg-white rounded-xl p-3">
                      {bars.map((h, i) => (
                        <div
                          key={i}
                          className="flex-1 rounded-sm bg-linear-to-t from-red-600 to-orange-400"
                          style={{ height: `${h}%` }}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Dark cards at the bottom */}
                  <div className="absolute bottom-0 inset-x-0 bg-neutral-900 rounded-t-3xl p-4 h-40">
                    <p className="text-[9px] text-white/50 mb-3">Category</p>
                    <div className="flex gap-3">
                      <div className="flex-1 h-20 rounded-2xl bg-neutral-800" />
                      <div className="flex-1 h-20 rounded-2xl bg-neutral-700" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Small accessibility icon bottom right */}
          <div className="absolute bottom-8 right-10 w-4 h-4 rounded-full border border-orange-500/70" />
        </aside>

        {/* Right Side - White auth panel */}
        <main className="relative flex-1 flex flex-col rounded-4xl bg-white shadow-xl shadow-neutral-300/50 lg:-ml-10 overflow-hidden">

          {/* Top bar */}
          <header className="flex items-center justify-between px-6 sm:px-10 pt-8">
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-full border-[3px] border-transparent bg-[conic-gradient(from_0deg,#ff4d00,#ffb800,#00c46a,#2b7fff,#a855f7,#ff4d00)] [mask:radial-gradient(farthest-side,transparent_62%,#000_64%)]" />
              <span className="text-lg font-medium text-neutral-900">Payoneer</span>
            </div>
            <Link to="/auth/signup">Sing Up</Link>
            {/* <a href="#" className="flex items-center gap-1.5 text-xs text-neutral-500 hover:text-neutral-900">
              <span className="w-4 h-4 rounded-full border border-neutral-300" />
              Sign Up
            </a> */}
          </header>

          {/* Form area */}
          <div className="flex-1 flex items-center justify-center px-6 sm:px-10 py-10">
            <div className="w-full max-w-sm">
              <Outlet />

            </div>
          </div>

          {/* Footer */}
          <footer className="flex items-center justify-between px-6 sm:px-10 pb-6 text-[11px] text-neutral-400">
            <span>© 2005-2026 Payoneer Inc.</span>
            <div className="flex items-center gap-6 text-neutral-700">
              <a href="#" className="hover:underline">Contact Us</a>
              <span>English ⌄</span>
            </div>
          </footer>
        </main>
      </div>
    </div>
  )
}
