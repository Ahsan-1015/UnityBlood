import "animate.css";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

const partners = [
  {
    name: "DMC Hospital",
    icon: "https://img.icons8.com/?size=100&id=rBh1fuOC6Bjx&format=png&color=000000",
  },
  {
    name: "Public Welfare Association",
    icon: "https://img.icons8.com/?size=100&id=121193&format=png&color=000000",
  },
  {
    name: "Red Foundation",
    icon: "https://img.icons8.com/?size=100&id=8mUEYCITnqJU&format=png&color=000000",
  },
  {
    name: "Blood Support ORG",
    icon: "https://img.icons8.com/?size=100&id=WELFrnfAT3Y3&format=png&color=000000",
  },
  {
    name: "We Care Org",
    icon: "https://img.icons8.com/?size=100&id=fRmL0OK6Sr9V&format=png&color=000000",
  },
];

const PartnersSupporters = () => {
  return (
    <section className="bg-white py-24 dark:bg-slate-950">
      <div className="container mx-auto px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
            Partners
          </p>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
            Supported by hospitals and community organizations
          </h2>
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-x-12 gap-y-8 opacity-70 dark:opacity-50">
          {partners.map((partner) => (
            <div
              key={partner.name}
              className="flex items-center gap-3"
            >
              <img
                src={partner.icon}
                alt={partner.name}
                className="h-8 w-8 object-contain grayscale opacity-80"
              />
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                {partner.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnersSupporters;
