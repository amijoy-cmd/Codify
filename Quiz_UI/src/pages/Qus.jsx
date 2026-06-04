import { useParams, useNavigate } from "react-router-dom";
import { useContext, useEffect, useMemo, useState } from "react";
import { AlertCircle, ArrowLeft, CheckCircle2, Send } from "lucide-react";
import API from "../utils/api";
import QusComp from "../components/QusComp";
import { AnswersContext } from "../context/AnswersContext";

const Qus = () => {
  const { quizId } = useParams();
  const navigate = useNavigate();
  const { checkedAnswer, setCheckedAnswer, setCurrentSubjectQusAns } =
    useContext(AnswersContext);

  const [quiz, setQuiz] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    const fetchQuiz = async () => {
      setLoading(true);
      setError("");
      setSubmitError("");
      setCheckedAnswer([]);

      try {
        const res = await API.get(`/quizzes/${quizId}`);
        setQuiz(res.data.data);
        setCurrentSubjectQusAns(res.data.data.questions || []);
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load quiz.");
      } finally {
        setLoading(false);
      }
    };

    fetchQuiz();
  }, [quizId, setCheckedAnswer, setCurrentSubjectQusAns]);

  const totalQuestions = quiz?.questions?.length || 0;
  const answeredCount = checkedAnswer.length;
  const unansweredCount = Math.max(totalQuestions - answeredCount, 0);
  const progress = totalQuestions
    ? Math.round((answeredCount / totalQuestions) * 100)
    : 0;

  const answeredIds = useMemo(
    () => new Set(checkedAnswer.map((answer) => answer.id)),
    [checkedAnswer]
  );

  const submitQuiz = async () => {
    if (!quiz || submitting) return;

    if (answeredCount !== totalQuestions) {
      setSubmitError(`Answer ${unansweredCount} more question${unansweredCount === 1 ? "" : "s"} before submitting.`);
      return;
    }

    setSubmitting(true);
    setSubmitError("");

    try {
      const payload = {
        quizId: quiz._id,
        answers: checkedAnswer.map((answer) => ({
          questionId: answer.id,
          selectedAnswer: answer.ans,
        })),
      };

      const res = await API.post("/quizzes/submit", payload);

      navigate("/result", {
        state: { result: res.data.result, quizTitle: quiz.title, tech: quiz.tech },
      });
    } catch (err) {
      setSubmitError(err.response?.data?.message || "Submit failed. Try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-[#080a0f] px-5 pt-28 text-white sm:px-8 lg:px-12">
        <div className="mx-auto max-w-5xl space-y-5">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-48 animate-pulse rounded-2xl border border-white/10 bg-white/[0.05]"
            />
          ))}
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="grid min-h-screen place-items-center bg-[#080a0f] px-5 text-white">
        <div className="max-w-lg rounded-2xl border border-red-400/30 bg-red-500/10 p-6 text-center">
          <AlertCircle className="mx-auto mb-4 text-red-300" size={36} />
          <p className="text-xl font-bold">{error}</p>
          <button
            onClick={() => navigate("/technology")}
            className="mt-6 inline-flex h-11 items-center gap-2 rounded-xl bg-white px-4 font-bold text-slate-950"
          >
            <ArrowLeft size={18} />
            Tracks
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#080a0f] px-5 pb-32 pt-28 text-white sm:px-8 lg:px-12">
      <section className="mx-auto max-w-5xl">
        <button
          onClick={() => navigate(`/technology/${quiz.tech}`)}
          className="mb-6 inline-flex h-11 items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 text-sm font-semibold text-slate-200 transition hover:border-white/30"
        >
          <ArrowLeft size={18} />
          {quiz.tech}
        </button>

        <div className="mb-6 rounded-3xl border border-white/10 bg-white/[0.045] p-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-300">
                {quiz.tech}
              </p>
              <h1 className="mt-2 text-3xl font-black leading-tight sm:text-5xl">
                {quiz.title}
              </h1>
              <p className="mt-3 text-slate-400">
                Created by {quiz.createdBy?.name || "Codify"}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 text-center">
              <QuizStat label="Answered" value={answeredCount} />
              <QuizStat label="Total" value={totalQuestions} />
              <QuizStat label="Progress" value={`${progress}%`} />
            </div>
          </div>

          <div className="mt-6 h-3 overflow-hidden rounded-full bg-black/35">
            <div
              className="h-full rounded-full bg-emerald-400 transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="mb-5 flex flex-wrap gap-2">
          {quiz.questions.map((question, index) => (
            <a
              key={question.id}
              href={`#question-${question.id}`}
              className={`grid h-9 w-9 place-items-center rounded-lg text-sm font-bold ${
                answeredIds.has(question.id)
                  ? "bg-emerald-400 text-slate-950"
                  : "bg-white/10 text-slate-300"
              }`}
            >
              {index + 1}
            </a>
          ))}
        </div>

        <div className="[&>div>article]:scroll-mt-28">
          <QusComp qus={quiz.questions} />
        </div>
      </section>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#080a0f]/95 px-5 py-4 backdrop-blur sm:px-8">
        <div className="mx-auto flex max-w-5xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 text-sm text-slate-300">
            {unansweredCount === 0 ? (
              <>
                <CheckCircle2 size={18} className="text-emerald-300" />
                Ready to submit
              </>
            ) : (
              <>
                <AlertCircle size={18} className="text-amber-300" />
                {unansweredCount} unanswered
              </>
            )}
          </div>

          <div className="flex flex-col gap-2 sm:items-end">
            {submitError && <p className="text-sm font-semibold text-amber-300">{submitError}</p>}
            <button
              onClick={submitQuiz}
              disabled={submitting}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-emerald-400 px-6 font-black text-slate-950 transition hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Send size={18} />
              {submitting ? "Submitting..." : "Submit quiz"}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
};

const QuizStat = ({ label, value }) => (
  <div className="min-w-20 rounded-2xl bg-black/25 px-4 py-3">
    <p className="text-2xl font-black">{value}</p>
    <p className="mt-1 text-xs text-slate-400">{label}</p>
  </div>
);

export default Qus;
