import { useLocation, useNavigate } from "react-router-dom";
import { ArrowRight, CheckCircle2, RotateCcw, XCircle } from "lucide-react";

const Result = () => {
  const navigate = useNavigate();
  const { state } = useLocation();

  if (!state?.result) {
    return (
      <main className="grid min-h-screen place-items-center bg-[#080a0f] px-5 text-white">
        <div className="rounded-2xl border border-white/10 bg-white/[0.045] p-8 text-center">
          <p className="text-2xl font-bold">No result found</p>
          <button
            onClick={() => navigate("/technology")}
            className="mt-6 rounded-xl bg-emerald-400 px-5 py-3 font-black text-slate-950"
          >
            Browse quizzes
          </button>
        </div>
      </main>
    );
  }

  const { score, totalQuestions, percentage, answers } = state.result;
  const incorrect = totalQuestions - score;

  const performance =
    percentage >= 85
      ? "Excellent"
      : percentage >= 65
      ? "Strong"
      : percentage >= 40
      ? "Keep practicing"
      : "Needs review";

  const band =
    percentage >= 85
      ? "from-emerald-400 to-teal-300"
      : percentage >= 65
      ? "from-sky-400 to-blue-400"
      : percentage >= 40
      ? "from-amber-300 to-orange-400"
      : "from-red-400 to-rose-500";

  return (
    <main className="min-h-screen bg-[#080a0f] px-5 py-12 text-white sm:px-8 lg:px-12">
      <section className="mx-auto max-w-5xl">
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.045]">
          <div className={`h-2 bg-gradient-to-r ${band}`} />
          <div className="grid gap-8 p-6 lg:grid-cols-[340px_1fr] lg:p-8">
            <div className="rounded-3xl bg-black/25 p-6 text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
                Quiz result
              </p>
              <div className="my-7">
                <span className="text-7xl font-black">{score}</span>
                <span className="text-2xl text-slate-400">/{totalQuestions}</span>
              </div>
              <div className="h-3 overflow-hidden rounded-full bg-white/10">
                <div
                  className={`h-full rounded-full bg-gradient-to-r ${band}`}
                  style={{ width: `${percentage}%` }}
                />
              </div>
              <p className="mt-5 text-3xl font-black">{percentage}%</p>
              <p className="mt-2 text-lg font-semibold text-slate-300">{performance}</p>
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-300">
                {state.tech || "Completed"}
              </p>
              <h1 className="mt-2 text-3xl font-black leading-tight sm:text-5xl">
                {state.quizTitle || "Quiz completed"}
              </h1>

              <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3">
                <ResultStat label="Correct" value={score} tone="text-emerald-300" />
                <ResultStat label="Wrong" value={incorrect} tone="text-red-300" />
                <ResultStat label="Accuracy" value={`${percentage}%`} tone="text-sky-300" />
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button
                  onClick={() => navigate("/technology")}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-emerald-400 px-5 font-black text-slate-950 transition hover:bg-emerald-300"
                >
                  Next track
                  <ArrowRight size={18} />
                </button>
                <button
                  onClick={() => navigate(-1)}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-5 font-bold text-slate-200 transition hover:border-white/30"
                >
                  <RotateCcw size={18} />
                  Review quiz
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-3xl border border-white/10 bg-white/[0.045] p-5 sm:p-6">
          <h2 className="text-2xl font-black">Answer breakdown</h2>
          <div className="mt-5 grid gap-3">
            {answers.map((answer, index) => (
              <div
                key={`${answer.questionId}-${index}`}
                className="rounded-2xl border border-white/10 bg-black/20 p-4"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3">
                    {answer.isCorrect ? (
                      <CheckCircle2 className="text-emerald-300" size={22} />
                    ) : (
                      <XCircle className="text-red-300" size={22} />
                    )}
                    <p className="font-bold">Question {index + 1}</p>
                  </div>
                  <span
                    className={`w-fit rounded-full px-3 py-1 text-sm font-bold ${
                      answer.isCorrect
                        ? "bg-emerald-400/15 text-emerald-200"
                        : "bg-red-400/15 text-red-200"
                    }`}
                  >
                    {answer.isCorrect ? "Correct" : "Wrong"}
                  </span>
                </div>

                {!answer.isCorrect && (
                  <div className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                    <p className="rounded-xl bg-red-400/10 p-3 text-red-100">
                      Your answer: {answer.selectedAnswer || "Not answered"}
                    </p>
                    <p className="rounded-xl bg-emerald-400/10 p-3 text-emerald-100">
                      Correct answer: {answer.correctAnswer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

const ResultStat = ({ label, value, tone }) => (
  <div className="rounded-2xl bg-black/25 p-4">
    <p className={`text-3xl font-black ${tone}`}>{value}</p>
    <p className="mt-1 text-sm text-slate-400">{label}</p>
  </div>
);

export default Result;
