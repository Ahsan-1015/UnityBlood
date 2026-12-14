import {
  FaBullhorn,
  FaCalendarCheck,
  FaHandsHelping,
  FaHospital,
  FaTruck,
} from "react-icons/fa";

const volunteerRoles = [
  {
    title: "Event Organizer",
    description: "Plan donation drives and coordinate local campaign days.",
    icon: FaCalendarCheck,
  },
  {
    title: "Outreach Coordinator",
    description: "Reach new donors and keep community groups informed.",
    icon: FaBullhorn,
  },
  {
    title: "Donation Center Assistant",
    description: "Support donors with guidance, queues, and basic help.",
    icon: FaHospital,
  },
  {
    title: "Transport Volunteer",
    description: "Help move blood units and urgent supplies where needed.",
    icon: FaTruck,
  },
];

const Volunteer = () => {
  return (
    <section className="bg-slate-50/50 py-24 dark:bg-slate-900/40 border-y border-slate-100 dark:border-slate-800/60">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
              Volunteer
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
              Coordinate the response.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Volunteers keep the network moving beyond a single donation. They organize drives, guide donors, and help urgent requests reach the right people.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {volunteerRoles.map(({ title, description, icon: Icon }) => (
              <div
                key={title}
                className="rounded-2xl border border-slate-200/80 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                  <Icon className="w-4 h-4" />
                </div>
                <h3 className="mt-5 text-base font-semibold text-slate-950 dark:text-white">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Volunteer;
