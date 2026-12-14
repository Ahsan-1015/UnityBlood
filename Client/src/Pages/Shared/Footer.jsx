import {
  faFacebook,
  faInstagram,
  faTwitter,
} from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "react-router-dom";
import logo from "../../assets/images/logo.png";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200/80 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* About Section */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <img src={logo} className="h-8 w-8" alt="UnityBlood" loading="lazy" />
              <span className="text-lg font-bold tracking-tight text-slate-950 dark:text-white">
                UnityBlood
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400 max-w-xs">
              UnityBlood is a platform dedicated to connecting blood donors with
              those in need. Our mission is to save lives by making blood
              donation simple, efficient, and impactful.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-950 dark:text-white">
              Platform
            </h3>
            <ul className="mt-6 space-y-4 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link to="/about" className="transition-colors hover:text-red-600 dark:hover:text-red-400">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/registration" className="transition-colors hover:text-red-600 dark:hover:text-red-400">
                  Become a Donor
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-red-600 dark:hover:text-red-400">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/faq" className="transition-colors hover:text-red-600 dark:hover:text-red-400">
                  FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-6">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-950 dark:text-white">
              Subscribe to newsletter
            </h3>
            <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">
              Stay updated with the latest news and events.
            </p>
            <form className="mt-6 flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-950 outline-none transition-colors focus:border-red-600 focus:ring-2 focus:ring-red-600/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-red-500"
                required
              />
              <button
                type="submit"
                className="rounded-xl bg-red-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-red-700"
              >
                Subscribe
              </button>
            </form>

            <div className="mt-8 flex gap-4">
              {[
                { icon: faFacebook, label: "Facebook" },
                { icon: faTwitter, label: "Twitter" },
                { icon: faInstagram, label: "Instagram" },
              ].map((social) => (
                <a
                  key={social.label}
                  href="#"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition-colors hover:border-red-600 hover:text-red-600 dark:border-slate-800 dark:text-slate-400 dark:hover:border-red-500 dark:hover:text-red-400"
                  aria-label={social.label}
                >
                  <FontAwesomeIcon icon={social.icon} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="mt-16 border-t border-slate-200/80 pt-8 text-center dark:border-slate-800">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            © {currentYear} UnityBlood. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
