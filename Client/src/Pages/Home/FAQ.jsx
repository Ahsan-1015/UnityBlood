import Lottie from "lottie-react";
import FAQLottie from "../../assets/faqLottie.json";

const faqs = [
  {
    question: "Who can donate blood?",
    answer:
      "Most healthy adults who meet the age, weight, and health requirements can donate. Donors should be free from active infection and should follow the recommended waiting period after a previous donation.",
  },
  {
    question: "Is it safe to donate blood?",
    answer:
      "Yes. Donation centers use sterile, single-use equipment, and trained staff guide donors through screening, donation, and short recovery.",
  },
  {
    question: "How long does the donation process take?",
    answer:
      "A regular whole-blood donation visit usually takes around 45 minutes to 1 hour, including registration, health screening, donation, and rest.",
  },
  {
    question: "What should I do before donating blood?",
    answer:
      "Eat a healthy meal, drink enough water, sleep well, avoid alcohol, and bring a valid ID or any required documents.",
  },
  {
    question: "How often can I donate blood?",
    answer:
      "For whole blood, many guidelines recommend waiting around 56 days. Platelet and plasma donation schedules can differ by center and medical guidance.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="bg-slate-50/50 py-24 dark:bg-slate-900/40 border-y border-slate-100 dark:border-slate-800/60">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
              Questions
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
              Donation basics, answered clearly
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400">
              Simple answers help donors feel prepared before they respond to a
              request or visit a donation center.
            </p>
            <div className="mt-8 hidden lg:block">
              <Lottie
                animationData={FAQLottie}
                loop={true}
                autoplay={true}
                className="max-w-xs"
              />
            </div>
          </div>

          <div className="lg:col-span-8 space-y-3">
            {faqs.map((faq, index) => (
              <details
                key={faq.question}
                className="group rounded-xl border border-slate-200/80 bg-white dark:border-slate-800 dark:bg-slate-900"
                open={index === 0}
              >
                <summary className="flex cursor-pointer items-center justify-between px-6 py-5 text-sm font-medium text-slate-950 dark:text-white [&::-webkit-details-marker]:hidden list-none">
                  {faq.question}
                  <span className="ml-4 shrink-0 text-slate-400 transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <div className="px-6 pb-5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
