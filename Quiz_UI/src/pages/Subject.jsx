import { useMemo, useState } from "react";
import { ArrowRight, Database, Layers3, Search, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { technologies } from "../data/technologies";

const categories = ["All", "Frontend", "Backend", "Database", "Language"];

const Subject = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const filteredTechnologies = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return technologies.filter((tech) => {
      const matchesCategory = category === "All" || tech.category === category;
      const matchesQuery =
        tech.name.toLowerCase().includes(normalizedQuery) ||
        tech.description.toLowerCase().includes(normalizedQuery);

      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  const categoryCounts = technologies.reduce((counts, tech) => {
    counts[tech.category] = (counts[tech.category] || 0) + 1;
    return counts;
  }, {});

  return (
    <main className="min-h-screen bg-[#080a0f] text-white">
      <section className="relative overflow-hidden border-b border-white/10 px-5 pb-12 pt-28 sm:px-8 lg:px-12">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(34,197,94,0.18),transparent_32%),radial-gradient(circle_at_80%_10%,rgba(59,130,246,0.18),transparent_28%)]" />
        <div className="relative mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-sm font-semibold text-emerald-200">
              <Sparkles size={16} />
              {technologies.length} technologies ready
            </div>

            <h1 className="max-w-4xl text-5xl font-black leading-tight sm:text-6xl lg:text-7xl">
              Choose a track and start a focused quiz.
            </h1>

            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
              Browse curated fundamentals across frontend, backend, databases,
              and programming languages. Each seeded track includes multiple
              quiz sets with instant scoring.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2">
            <Stat icon={<Layers3 size={20} />} label="Tracks" value={technologies.length} />
            <Stat icon={<Database size={20} />} label="Seeded quizzes" value="20+" />
            <Stat label="Categories" value={categories.length - 1} />
            <Stat label="Question bank" value="160+" />
          </div>
        </div>
      </section>

      <section id="tech-sec" className="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:px-12">
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-md">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              size={20}
            />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search technology"
              className="h-12 w-full rounded-xl border border-white/10 bg-white/[0.06] pl-12 pr-4 text-white outline-none transition placeholder:text-slate-500 focus:border-emerald-400"
            />
          </div>

          <div className="flex gap-2 overflow-x-auto pb-1">
            {categories.map((item) => (
              <button
                key={item}
                onClick={() => setCategory(item)}
                className={`h-11 shrink-0 rounded-xl border px-4 text-sm font-semibold transition ${
                  category === item
                    ? "border-emerald-400 bg-emerald-400 text-black"
                    : "border-white/10 bg-white/[0.04] text-slate-300 hover:border-white/30"
                }`}
              >
                {item}
                {item !== "All" && (
                  <span className="ml-2 text-xs opacity-70">{categoryCounts[item] || 0}</span>
                )}
              </button>
            ))}
          </div>
        </div>

        {filteredTechnologies.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-white/15 bg-white/[0.03] px-6 py-16 text-center">
            <p className="text-xl font-semibold text-white">No technology found</p>
            <p className="mt-2 text-slate-400">Try another search or category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {filteredTechnologies.map((tech) => (
              <article
                key={tech.name}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.045] transition hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.07]"
              >
                <div className={`h-1.5 bg-gradient-to-r ${tech.accent}`} />
                <div className="p-6">
                  <div className="mb-6 flex items-start justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="grid h-14 w-14 place-items-center rounded-2xl bg-white p-2">
                        <img src={tech.icon} alt="" className="h-9 w-9" />
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold">{tech.name}</h2>
                        <p className="mt-1 text-sm text-slate-400">{tech.category}</p>
                      </div>
                    </div>
                  </div>

                  <p className="min-h-16 text-sm leading-6 text-slate-300">
                    {tech.description}
                  </p>

                  <button
                    onClick={() => navigate(`/technology/${tech.name}`)}
                    className="mt-7 inline-flex h-11 items-center gap-2 rounded-xl bg-white px-4 text-sm font-bold text-slate-950 transition hover:bg-emerald-300"
                  >
                    Open quizzes
                    <ArrowRight size={18} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
};

const Stat = ({ icon, label, value }) => (
  <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-5">
    <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-emerald-300">
      {icon || <Sparkles size={20} />}
    </div>
    <p className="text-3xl font-black">{value}</p>
    <p className="mt-1 text-sm text-slate-400">{label}</p>
  </div>
);

export default Subject;
