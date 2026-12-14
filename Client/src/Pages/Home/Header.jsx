import { useContext } from "react";
import {
  FaArrowRight,
  FaMapMarkerAlt,
  FaSearch,
  FaShieldAlt,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import header_img from "../../assets/images/header_img.webp";
import { AuthContext } from "../../providers/AuthProvider";

export default function Header() {
  const { user } = useContext(AuthContext);

  return (
    <header className="relative overflow-hidden bg-slate-950 text-white">
      {/* Immersive background image with architectural grade dark overlays */}
      <div aria-hidden className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1579684384525-bed6b27e65c3?auto=format&fit=crop&q=80&w=1600"
          alt="Blood donation hero background"
          width="1600"
          height="900"
          fetchPriority="high"
          className="h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-slate-950/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-20 sm:py-28 lg:py-36">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* Left Column: Core Message & Actions */}
          <div className="lg:col-span-7">
            {/* Trust Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-red-500/20 bg-red-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-red-400 backdrop-blur-md">
              <FaShieldAlt className="text-red-500" />
              Verified Blood Network & Emergency Response
            </div>

            {/* Impactful Headline */}
            <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl leading-[1.08]">
              Find a life-saving donor <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-rose-500 to-red-400">
                before the hour runs out.
              </span>
            </h1>

            {/* Subtitle keeping the app's exact purpose */}
            <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-slate-300 font-normal">
              UnityBlood connects donors, recipients, and volunteers across every district instantly, replacing frustrating phone trees with reliable coordination.
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              {!user && (
                <Link
                  to="/registration"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-8 py-4 text-sm font-semibold text-white shadow-lg shadow-red-600/30 transition-all hover:bg-red-700 active:scale-95"
                >
                  Become a donor
                  <FaArrowRight className="text-xs" />
                </Link>
              )}
              <Link
                to="/searchDonors"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/60 px-8 py-4 text-sm font-semibold text-white backdrop-blur-md transition-all hover:bg-slate-800 hover:border-slate-600 active:scale-95"
              >
                <FaSearch className="text-xs text-red-400" />
                Search donors
              </Link>
            </div>
          </div>

          {/* Right Column: Floating Live Context Card */}
          <div className="lg:col-span-5 lg:flex lg:justify-end">
            <div className="w-full max-w-md rounded-2xl border border-slate-800/80 bg-slate-900/70 p-6 backdrop-blur-xl shadow-2xl">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-500/15 text-red-500">
                  <FaMapMarkerAlt className="text-lg" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">Active Network</span>
                  </div>
                  <h3 className="mt-1 text-base font-semibold text-white">
                    Precision District Matching
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-400 leading-relaxed">
                    Instantly filter by blood group, division, district, and upazilla to reach donors closest to the medical center.
                  </p>
                </div>
              </div>

              {/* Mini Quick Metric inside Card */}
              <div className="mt-6 grid grid-cols-2 gap-4 border-t border-slate-800/80 pt-4 text-center">
                <div className="rounded-lg bg-slate-950/50 p-3 border border-slate-800/50">
                  <p className="text-xl font-bold text-white">64+</p>
                  <p className="text-[11px] text-slate-400 uppercase tracking-wider mt-0.5">Districts</p>
                </div>
                <div className="rounded-lg bg-slate-950/50 p-3 border border-slate-800/50">
                  <p className="text-xl font-bold text-white">8 Groups</p>
                  <p className="text-[11px] text-slate-400 uppercase tracking-wider mt-0.5">Compatible</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Metrics Bar */}
        <div className="mt-16 grid grid-cols-2 gap-6 sm:grid-cols-4 border-t border-slate-800/80 pt-8 tabular-nums">
          {[
            ["24/7", "Active Request Support"],
            ["64+", "Districts Connected"],
            ["100%", "Secure & Verified Flow"],
            ["3x", "Faster Response Time"],
          ].map(([value, label], idx) => (
            <div key={idx} className="rounded-xl bg-slate-900/30 border border-slate-800/40 p-4 backdrop-blur-sm">
              <p className="text-2xl sm:text-3xl font-bold tracking-tight text-white">{value}</p>
              <p className="mt-1 text-xs text-slate-400 font-medium">{label}</p>
            </div>
          ))}
        </div>

      </div>
    </header>
  );
}
