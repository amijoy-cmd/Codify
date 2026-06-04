import { useContext, useEffect, useMemo } from "react";
import { CheckCircle2 } from "lucide-react";
import { AnswersContext } from "../context/AnswersContext";

const QusComp = ({ qus }) => {
  const {
    checkedAnswer,
    setCheckedAnswer,
    setCurrentSubjectQusAns,
  } = useContext(AnswersContext);

  const selectedByQuestion = useMemo(() => {
    return checkedAnswer.reduce((map, item) => {
      map[item.id] = item.ans;
      return map;
    }, {});
  }, [checkedAnswer]);

  useEffect(() => {
    setCurrentSubjectQusAns(qus);
  }, [qus, setCurrentSubjectQusAns]);

  const selectAnswer = (questionId, answer) => {
    setCheckedAnswer((previous) =>
      previous.some((item) => item.id === questionId)
        ? previous.map((item) =>
            item.id === questionId ? { id: questionId, ans: answer } : item
          )
        : [...previous, { id: questionId, ans: answer }]
    );
  };

  return (
    <div className="space-y-5">
      {qus.map((question, questionIndex) => (
        <article
          key={question.id}
          id={`question-${question.id}`}
          className="rounded-2xl border border-white/10 bg-white/[0.045] p-5 sm:p-6"
        >
          <div className="mb-5 flex items-start gap-4">
            <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-emerald-400 font-black text-slate-950">
              {questionIndex + 1}
            </div>
            <h2 className="pt-1 text-xl font-bold leading-8 text-white sm:text-2xl">
              {question.question}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {question.options.map((option) => {
              const isSelected = selectedByQuestion[question.id] === option;

              return (
                <label
                  key={option}
                  className={`flex min-h-16 cursor-pointer items-center gap-3 rounded-xl border p-4 transition ${
                    isSelected
                      ? "border-emerald-400 bg-emerald-400/15 text-white"
                      : "border-white/10 bg-black/20 text-slate-300 hover:border-white/30 hover:bg-white/[0.06]"
                  }`}
                >
                  <input
                    type="radio"
                    name={`question-${question.id}`}
                    value={option}
                    checked={isSelected}
                    onChange={(event) =>
                      selectAnswer(question.id, event.target.value)
                    }
                    className="sr-only"
                  />
                  <span
                    className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border ${
                      isSelected ? "border-emerald-300 bg-emerald-300 text-slate-950" : "border-white/20"
                    }`}
                  >
                    {isSelected && <CheckCircle2 size={17} />}
                  </span>
                  <span className="text-base font-semibold leading-6">{option}</span>
                </label>
              );
            })}
          </div>
        </article>
      ))}
    </div>
  );
};

export default QusComp;
