import { Link } from "react-router-dom";

export default function About() {
  return (
    <section className="bg-white py-24 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
            About UnityBlood
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-5xl">
            Saving lives, one donation at a time
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400">
            UnityBlood is a community-driven platform that connects blood donors
            with recipients in need. We believe that no one should struggle to
            find blood during a medical emergency.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
          {[
            {
              title: "Our Mission",
              description:
                "To make blood donation accessible, efficient, and reliable for everyone in need across all districts.",
            },
            {
              title: "Our Vision",
              description:
                "A world where no life is lost due to blood shortage, powered by a connected community of donors.",
            },
            {
              title: "Our Values",
              description:
                "Trust, speed, community, and transparency in every donation request and fulfillment.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-200/80 bg-slate-50/50 p-8 dark:border-slate-800 dark:bg-slate-900/60"
            >
              <h3 className="text-lg font-semibold text-slate-950 dark:text-white">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link
            to="/registration"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-8 py-3.5 text-sm font-medium text-white transition-colors hover:bg-red-700"
          >
            Join as a donor
          </Link>
        </div>
      </div>
    </section>
  );
}
