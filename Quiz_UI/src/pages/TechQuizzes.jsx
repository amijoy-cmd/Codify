import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Clock3, ListChecks, RefreshCw, Trophy } from "lucide-react";
import API from "../utils/api";
import { technologies } from "../data/technologies";

const TechQuizzes = () => {
  const { tech } = useParams();
  const navigate = useNavigate();
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const selectedTech = useMemo(
    () => technologies.find((item) => item.name === tech),
    [tech]
  );

  const fetchQuizzes = async () => {
    setLoading(true);
    setError("");

    try {
      const res = await API.get(`/quizzes?tech=${encodeURIComponent(tech)}`);
      setQuizzes(res.data.data || []);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load quizzes.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuizzes();
  }, [tech]);

  const totalQuestions = quizzes.reduce(
    (total, quiz) => total + (quiz.questions?.length || 0),
    0
  );

  return (
    <main className="min-h-screen bg-[#080a0f] px-5 pb-12 pt-28 text-white sm:px-8 lg:px-12">
      <section className="mx-auto max-w-7xl">
        <button
          onClick={() => navigate("/technology")}
          className="mb-6 inline-flex h-11 items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 text-sm font-semibold text-slate-200 transition hover:border-white/30"
        >
          <ArrowLeft size={18} />
          Tracks
        </button>

        <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.045]">
          <div className={`h-2 bg-gradient-to-r ${selectedTech?.accent || "from-emerald-400 to-blue-500"}`} />
          <div className="grid gap-8 p-6 lg:grid-cols-[1fr_380px] lg:p-8">
            <div>
              <div className="mb-5 flex items-center gap-4">
                {selectedTech?.icon && (
                  <div className="grid h-16 w-16 place-items-center rounded-2xl bg-white p-2">
                    <img src={selectedTech.icon} alt="" className="h-11 w-11" />
                  </div>
                )}
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-300">
                    {selectedTech?.category || "Technology"}
                  </p>
                  <h1 className="mt-1 text-4xl font-black sm:text-5xl">{tech}</h1>
                </div>
              </div>

              <p className="max-w-3xl text-lg leading-8 text-slate-300">
                {selectedTech?.description ||
                  "Practice focused quizzes and measure your progress instantly."}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <Metric icon={<ListChecks size={18} />} label="Quizzes" value={quizzes.length} />
              <Metric icon={<Trophy size={18} />} label="Questions" value={totalQuestions} />
              <Metric icon={<Clock3 size={18} />} label="Format" value="Instant" />
            </div>
          </div>
        </div>

        <div className="mt-8">
          {loading && (
            <div className="grid gap-5 md:grid-cols-2">
              {[1, 2, 3, 4].map((item) => (
                <div
                  key={item}
                  className="h-52 animate-pulse rounded-2xl border border-white/10 bg-white/[0.05]"
                />
              ))}
            </div>
          )}

          {!loading && error && (
            <div className="rounded-2xl border border-red-400/30 bg-red-500/10 p-6">
              <p className="font-semibold text-red-200">{error}</p>
              <button
                onClick={fetchQuizzes}
                className="mt-4 inline-flex h-11 items-center gap-2 rounded-xl bg-red-400 px-4 text-sm font-bold text-red-950"
              >
                <RefreshCw size={17} />
                Retry
              </button>
            </div>
          )}

          {!loading && !error && quizzes.length === 0 && (
            <div className="rounded-2xl border border-dashed border-white/15 bg-white/[0.03] px-6 py-16 text-center">
              <p className="text-xl font-semibold">No quizzes available for {tech}</p>
              <p className="mt-2 text-slate-400">Run the backend seed command or create a quiz as a creator.</p>
            </div>
          )}

          {!loading && !error && quizzes.length > 0 && (
            <div className="grid gap-5 md:grid-cols-2">
              {quizzes.map((quiz, index) => (
                <article
                  key={quiz._id}
                  className="rounded-2xl border border-white/10 bg-white/[0.045] p-6 transition hover:-translate-y-1 hover:border-emerald-400/50 hover:bg-white/[0.07]"
                >
                  <div className="mb-5 flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold text-emerald-300">
                        Quiz {String(index + 1).padStart(2, "0")}
                      </p>
                      <h2 className="mt-2 text-2xl font-bold leading-tight">{quiz.title}</h2>
                    </div>
                    <span className="rounded-full bg-white/10 px-3 py-1 text-sm text-slate-300">
                      {quiz.totalAttempts || 0} attempts
                    </span>
                  </div>

                  <div className="mb-6 grid grid-cols-2 gap-3 text-sm">
                    <div className="rounded-xl bg-black/25 p-4">
                      <p className="text-slate-400">Questions</p>
                      <p className="mt-1 text-2xl font-black">{quiz.questions?.length || 0}</p>
                    </div>
                    <div className="rounded-xl bg-black/25 p-4">
                      <p className="text-slate-400">Creator</p>
                      <p className="mt-1 truncate text-base font-bold text-white">
                        {quiz.createdBy?.name || "Codify"}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => navigate(`/quiz/${quiz._id}`)}
                    className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-emerald-400 px-4 font-black text-slate-950 transition hover:bg-emerald-300"
                  >
                    Start quiz
                    <ArrowRight size={19} />
                  </button>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
};

const Metric = ({ icon, label, value }) => (
  <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
    <div className="mb-3 text-emerald-300">{icon}</div>
    <p className="text-2xl font-black">{value}</p>
    <p className="mt-1 text-xs text-slate-400">{label}</p>
  </div>
);

export default TechQuizzes;
