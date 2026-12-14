import { useState, useEffect } from "react";
import { FaSearch } from "react-icons/fa";
import { Link } from "react-router-dom";
import useAxiosPublic from "../../hooks/useAxiosPublic";

export default function UrgentNeedsSection() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const axiosPublic = useAxiosPublic();

  useEffect(() => {
    axiosPublic
      .get("/pending-donation-requests")
      .then((res) => {
        // Show only the first 3 requests
        setRequests(res.data.slice(0, 3));
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching donation requests:", err);
        setLoading(false);
      });
  }, [axiosPublic]);

  if (loading) {
    return (
      <section className="py-24 text-center">
        <p className="text-slate-500 dark:text-slate-400">Loading requests...</p>
      </section>
    );
  }

  return (
    <section className="border-y border-slate-200/80 bg-slate-50/50 py-24 dark:border-slate-800 dark:bg-slate-900/40">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-red-600 dark:text-red-400">
              Live Feed
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
              Urgent donation requests
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400 max-w-xl">
              Real-time emergency needs. Your response can save a life right now.
            </p>
          </div>
          <Link
            to="/pending-donation-requests"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 active:scale-[0.98] dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
          >
            <FaSearch className="text-xs" />
            View all requests
          </Link>
        </div>

        {requests.length > 0 ? (
          <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
            {requests.map((req) => (
              <div
                key={req._id}
                className="group relative rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all duration-300 hover:border-red-500/50 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-600 text-xl font-extrabold text-white shadow-lg shadow-red-600/20">
                    {req.bloodGroup}
                  </span>
                  <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-700 border border-red-200 dark:bg-red-950/50 dark:text-red-400 dark:border-red-900/50">
                    {req.date}
                  </span>
                </div>

                <div className="mt-6">
                  <h3 className="text-base font-semibold text-slate-950 dark:text-white truncate">
                    {req.recipientName}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-300">
                    {req.hospital}
                  </p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {req.upazilla}, {req.district}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Status: {req.donationStatus}
                  </span>
                  <Link
                    to={`/donation-request-details/${req._id}`}
                    className="text-xs font-semibold text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
                  >
                    Respond &rarr;
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-16 text-center text-slate-500 dark:text-slate-400">
            No urgent requests at the moment.
          </div>
        )}
      </div>
    </section>
  );
}
