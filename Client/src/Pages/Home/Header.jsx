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
      {/* Immersive background image with dark overlays */}
      <div aria-hidden className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1579684384525-bed6b27e65c3?auto=format&fit=crop&q=75&w=800"
          srcSet="https://images.unsplash.com/photo-1579684384525-bed6b27e65c3?auto=format&fit=crop&q=75&w=480 480w, https://images.unsplash.com/photo-1579684384525-bed6b27e65c3?auto=format&fit=crop&q=75&w=800 800w, https://images.unsplash.com/photo-1579684384525-bed6b27e65c3?auto=format&fit=crop&q=80&w=1200 1200w"
          sizes="100vw"
          alt="Blood donation hero background"
          width="1200"
          height="800"
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/70 via-slate-950/80 to-slate-950 lg:bg-gradient-to-r lg:from-slate-950 lg:via-slate-950/90 lg:to-slate-950/40" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8 items-center">

          {/* Left Column: Core Message & Actions */}
          <div className="lg:col-span-7 text-center lg:text-left">
            {/* Trust Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-red-500/20 bg-red-500/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-red-400 backdrop-blur-md sm:px-4">
              <FaShieldAlt className="text-red-500 shrink-0" />
              <span className="truncate">Verified Blood Network & Emergency Response</span>
            </div>

            {/* Impactful Headline */}
            <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl leading-[1.1]">
              Find a life-saving donor
              <span className="block bg-gradient-to-r from-red-500 via-rose-500 to-red-400 bg-clip-text text-transparent">
                before the hour runs out.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="mt-5 mx-auto max-w-xl text-base leading-relaxed text-slate-300 lg:mx-0 sm:text-lg">
              UnityBlood connects donors, recipients, and volunteers across every district instantly, replacing frustrating phone trees with reliable coordination.
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
              {!user && (
                <Link
                  to="/registration"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-red-600/30 transition hover:bg-red-700 active:scale-95 sm:px-8 sm:py-4"
                >
                  Become a donor
                  <FaArrowRight className="text-xs shrink-0" />
                </Link>
              )}
              <Link
                to="/searchDonors"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/60 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-slate-800 hover:border-slate-600 active:scale-95 sm:px-8 sm:py-4"
              >
                <FaSearch className="text-xs text-red-400 shrink-0" />
                Search donors
              </Link>
            </div>
          </div>

          {/* Right Column: Floating Live Context Card */}
          <div className="lg:col-span-5 w-full">
            <div className="mx-auto w-full max-w-md rounded-2xl border border-slate-800/80 bg-slate-900/70 p-5 backdrop-blur-xl shadow-2xl sm:p-6">
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="flex h-10 w-10 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl bg-red-500/15 text-red-500">
                  <FaMapMarkerAlt className="text-base sm:text-lg" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">Active Network</span>
                  </div>
                  <h3 className="mt-1 text-sm sm:text-base font-semibold text-white">
                    Precision District Matching
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-400 leading-relaxed">
                    Instantly filter by blood group, division, district, and upazilla to reach donors closest to the medical center.
                  </p>
                </div>
              </div>

              {/* Mini Quick Metric inside Card */}
              <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 border-t border-slate-800/80 pt-4 text-center">
                <div className="rounded-lg bg-slate-950/50 p-3 border border-slate-800/50">
                  <p className="text-lg sm:text-xl font-bold text-white">64+</p>
                  <p className="text-[11px] text-slate-400 uppercase tracking-wider mt-0.5">Districts</p>
                </div>
                <div className="rounded-lg bg-slate-950/50 p-3 border border-slate-800/50">
                  <p className="text-lg sm:text-xl font-bold text-white">8 Groups</p>
                  <p className="text-[11px] text-slate-400 uppercase tracking-wider mt-0.5">Compatible</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Metrics Bar */}
        <div className="mt-12 sm:mt-16 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4 border-t border-slate-800/80 pt-8 tabular-nums">
          {[
            ["24/7", "Active Request Support"],
            ["64+", "Districts Connected"],
            ["100%", "Secure & Verified Flow"],
            ["3x", "Faster Response Time"],
          ].map(([value, label], idx) => (
            <div key={idx} className="rounded-xl bg-slate-900/30 border border-slate-800/40 p-3 sm:p-4 backdrop-blur-sm text-center sm:text-left">
              <p className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-white">{value}</p>
              <p className="mt-1 text-[11px] sm:text-xs text-slate-400 font-medium">{label}</p>
            </div>
          ))}
        </div>

      </div>
    </header>
  );
}
