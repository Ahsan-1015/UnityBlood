import { Link } from "react-router-dom";

const testimonials = [
  {
    quote:
      "The request details were clear, and I could contact the recipient quickly. It made donating feel simple and meaningful.",
    name: "Arif Rahman",
    role: "Regular donor",
    image:
      "https://img.freepik.com/premium-photo/excited-man-pointing-chest_251859-1951.jpg",
  },
  {
    quote:
      "During a stressful hospital moment, UnityBlood helped us find donors faster than calling people one by one.",
    name: "Nusrat Jahan",
    role: "Recipient family",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSucZOUE43Dq9zm9MJqxub3XQy_Ukq2wl2nnA&s",
  },
  {
    quote:
      "The dashboard keeps donation requests organized. I can see status, history, and next actions without confusion.",
    name: "Alex Brown",
    role: "Volunteer",
    image:
      "https://as1.ftcdn.net/jpg/03/21/51/22/220_F_321512215_iLQIdpoXLd9gVYCtX4EZ9dyhJNz3BbTk.jpg",
  },
];

export default function Testimonials() {
  return (
    <section className="border-y border-slate-200/70 bg-white py-24 dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4">
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
              Community
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
              Trusted when timing matters
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400">
              Real donation work depends on clarity and speed. These are the
              people the platform is built for — donors, families, and the
              volunteers who coordinate them.
            </p>
            <Link
              to="/registration"
              className="mt-8 inline-flex items-center justify-center rounded-lg bg-red-700 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-red-800 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
            >
              Become a donor
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3">
            {testimonials.map((item) => (
              <figure
                key={item.name}
                className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-slate-50/70 p-6 dark:border-slate-800 dark:bg-slate-900"
              >
                <blockquote className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {item.quote}
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <img
                    src={item.image}
                    alt=""
                    className="h-10 w-10 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-sm font-medium text-slate-950 dark:text-white">
                      {item.name}
                    </p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      {item.role}
                    </p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
