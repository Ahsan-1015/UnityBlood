import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

export default function ImpactSection() {
  return (
    <section className="bg-slate-50/50 py-24 dark:bg-slate-900/40 border-y border-slate-200/80 dark:border-slate-800">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
          {/* Text Content */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-red-600 dark:text-red-400">
              Our Impact
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
              Every drop counts.<br />Every donor is a hero.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-slate-600 dark:text-slate-400">
              Blood donation connects communities. With every successful match, we ensure hospitals get supplies on time and patients get a second chance at life.
            </p>

            <div className="mt-10 grid grid-cols-3 gap-6 tabular-nums">
              <div>
                <p className="text-3xl font-bold text-slate-950 dark:text-white">5,200+</p>
                <p className="mt-1 text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">Donors</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-slate-950 dark:text-white">12,000+</p>
                <p className="mt-1 text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">Units Donated</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-slate-950 dark:text-white">128+</p>
                <p className="mt-1 text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">Hospitals</p>
              </div>
            </div>

            <div className="mt-10">
              <Link
                to="/registration"
                className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-6 py-3.5 text-sm font-semibold text-white hover:bg-red-700 transition-colors"
              >
                Be the reason someone lives <FaArrowRight className="text-xs" />
              </Link>
            </div>
          </div>

          {/* Visual Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="overflow-hidden rounded-2xl bg-slate-200 dark:bg-slate-800 h-56 lg:h-72">
              <img
                src="https://images.unsplash.com/photo-1615461066841-6116e61058f4?auto=format&fit=crop&q=80&w=800"
                alt="Blood donation at center"
                width="400"
                height="300"
                className="h-full w-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="overflow-hidden rounded-2xl bg-slate-200 dark:bg-slate-800 h-56 lg:h-72 mt-8 lg:mt-12">
              <img
                src="https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?auto=format&fit=crop&q=80&w=800"
                alt="Donor smiling after donation"
                width="400"
                height="300"
                className="h-full w-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="col-span-2 rounded-2xl bg-red-600 p-6 text-white dark:bg-red-700">
              <p className="text-sm font-medium">
                "One donation can save up to three lives. Be a part of the world's most generous community."
              </p>
              <p className="mt-2 text-xs opacity-80">— WHO Guidelines on Blood Safety</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
