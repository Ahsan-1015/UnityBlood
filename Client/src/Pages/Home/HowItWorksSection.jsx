import { FaUserPlus, FaSearchLocation, FaHeartbeat, FaAward } from "react-icons/fa";

export default function HowItWorksSection() {
  const steps = [
    {
      step: "01",
      icon: FaUserPlus,
      title: "Register & Get Verified",
      desc: "Sign up in 60 seconds with your blood group, district, and contact info to join the verified network.",
    },
    {
      step: "02",
      icon: FaSearchLocation,
      title: "Locate or Post Requests",
      desc: "Search nearby donors using accurate location filters, or post an emergency request for blood instantly.",
    },
    {
      step: "03",
      icon: FaHeartbeat,
      title: "Direct Connection",
      desc: "Connect directly with matching donors or patients without mediators, saving crucial minutes.",
    },
    {
      step: "04",
      icon: FaAward,
      title: "Save Lives & Inspire",
      desc: "Complete the donation, record impact in your dashboard, and inspire others in your community.",
    },
  ];

  return (
    <section className="bg-white py-24 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-red-600 dark:text-red-400">
            Simple & Transparent
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
            How UnityBlood works
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400">
            A frictionless, community-driven workflow designed to remove delays during medical emergencies.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="relative rounded-2xl border border-slate-200/80 bg-slate-50/50 p-6 dark:border-slate-800 dark:bg-slate-900/40"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-600/10 text-red-600 dark:bg-red-500/10 dark:text-red-400">
                    <Icon className="text-lg" />
                  </div>
                  <span className="text-2xl font-black text-slate-300 dark:text-slate-800">
                    {item.step}
                  </span>
                </div>
                <h3 className="mt-6 text-base font-semibold text-slate-950 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
