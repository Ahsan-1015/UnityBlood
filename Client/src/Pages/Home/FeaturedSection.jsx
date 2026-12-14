import { FaHeartbeat, FaHospitalUser, FaShieldAlt } from "react-icons/fa";

const features = [
  {
    icon: FaHeartbeat,
    title: "Emergency Ready",
    description:
      "Urgent requests are categorized by blood group, precise location, hospital, and time so donors can respond instantly when seconds count.",
  },
  {
    icon: FaHospitalUser,
    title: "Streamlined Requests",
    description:
      "Recipients and volunteers can publish, manage, and track donation status with complete transparency in one reliable platform.",
  },
  {
    icon: FaShieldAlt,
    title: "Role-Based Security",
    description:
      "Donors, volunteers, and administrators operate within secured dashboards tailored for safe and verified community care.",
  },
];

export default function FeaturedSection() {
  return (
    <section className="bg-slate-50/50 py-24 dark:bg-slate-900/40 border-y border-slate-100 dark:border-slate-800/60">
      <div className="container mx-auto px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-red-600 dark:text-red-400">
            Platform Capabilities
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
            Built for speed, clarity, and trust.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400">
            Every feature is structured around genuine healthcare needs, replacing friction with seamless coordination.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
          {features.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="group relative rounded-2xl border border-slate-200/80 bg-white p-8 transition-all duration-300 hover:border-slate-300 hover:shadow-xl hover:shadow-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700 dark:hover:shadow-none"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-600 transition-colors group-hover:bg-red-600 group-hover:text-white dark:bg-red-950/40 dark:text-red-400">
                <Icon className="text-lg" />
              </div>
              <h3 className="mt-6 text-lg font-semibold text-slate-950 dark:text-white">
                {title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
