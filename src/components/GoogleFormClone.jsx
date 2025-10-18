import React, { useState } from "react";
import FormHeader from "./FormHeader";
import FormFooter from "./FormFooter";

export default function GoogleFormClone() {
  const API_URL = "https://6896b520250b078c2040001c.mockapi.io/responses";

  const initialQuestions = [
    {
      id: 1,
      type: "short",
      label: "Participant's Name",
      placeholder: "Enter your full name",
      required: true,
    },
    {
      id: 2,
      type: "email",
      label: "Email Address",
      placeholder: "you@example.com",
      required: true,
    },
    {
      id: 3,
      type: "short",
      label: "Contact Number",
      placeholder: "e.g. +92 300 1234567",
      required: true,
    },
    {
      id: 4,
      type: "select",
      label: "Qualification:",
      options: ["Select Degree", "Intermediate", "BS", "MSc", "MPhil", "PhD"],
      required: true,
    },
    {
      id: 5,
      type: "multiple",
      label: "Interest Area",
      options: [
        "Frontend Development",
        "Backend Development",
        "Full-Stack Development",
        "App Development",
        "Others...",
      ],
      required: false,
    },
    {
      id: 6,
      type: "paragraph",
      label:
        "Could you tell us about your goals and the ways you’re learning to achieve them?",
      placeholder: "Write here...",
      required: false,
    },
  ];

  const [questions] = useState(initialQuestions);
  const [answers, setAnswers] = useState({});
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  function handleChange(q, value) {
    setAnswers((prev) => ({ ...prev, [q.id]: value }));
  }

  function validate() {
    const errors = {};
    for (const q of questions) {
      if (q.required && (!answers[q.id] || answers[q.id].trim() === "")) {
        errors[q.id] = "This field is required.";
      }
    }
    return errors;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    setTouched(Object.fromEntries(questions.map((q) => [q.id, true])));
    if (Object.keys(errs).length > 0) return;

    try {
      setLoading(true);

      // 🔒 Security Check: Prevent duplicate email or contact number
      const res = await fetch(API_URL);
      const existingData = await res.json();

      const email = answers[2]?.trim().toLowerCase();
      const contact = answers[3]?.trim();

      const duplicate = existingData.find(
        (item) =>
          item.answers?.[2]?.trim().toLowerCase() === email ||
          item.answers?.[3]?.trim() === contact
      );

      if (duplicate) {
        alert(
          "⚠️ You have already submitted this form with the same email or contact number."
        );
        setLoading(false);
        return;
      }

      // Save to MockAPI
      const payload = {
        submittedAt: new Date().toISOString(),
        answers,
      };

      const saveRes = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      await saveRes.json();
      setSubmitted(true);
    } catch (error) {
      console.error("❌ Error:", error);
      alert("Something went wrong while submitting your form.");
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <div className="max-w-3xl mx-auto p-6">
        <FormHeader />
        <div className="bg-white shadow-lg rounded-xl p-6 border-t-4 border-green-2">
          <h2 className="text-2xl font-bold mb-3 text-green-600">
            ✅ Response Recorded!
          </h2>
          <p className="mb-4 text-gray-600">
            Your information has been safely recorded. Our team will reach out
            to you soon.
          </p>

          <div className="space-y-3">
            {questions.map((q) => (
              <div key={q.id} className="border rounded p-3 bg-gray-50">
                <div className="text-sm font-medium text-gray-700">
                  {q.label}
                </div>
                <div className="mt-1 text-gray-800">{answers[q.id] || "—"}</div>
              </div>
            ))}
          </div>

          <button
            className="mt-6 px-5 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition"
            onClick={() => {
              setSubmitted(false);
              setAnswers({});
              setTouched({});
            }}
          >
            Submit another response
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 to-blue-50 py-4">
      <div className="max-w-3xl mx-auto p-6">
        <FormHeader />
        <div className="bg-white rounded-2xl shadow-lg p-8 border-t-4 border-indigo-600">
          <header className="mb-6 text-center">
            <h1 className="text-3xl font-bold text-indigo-700">
              Registration Form: — Apply Today!
            </h1>
            <p className="text-gray-600 mt-2">
              Ready to begin? Let’s start with this quick form!
            </p>
          </header>

          <form onSubmit={handleSubmit}>
            {questions.map((q) => (
              <div key={q.id} className="mb-5">
                <label className="block text-sm font-medium text-gray-800 mb-2">
                  {q.label}{" "}
                  {q.required && <span className="text-red-500">*</span>}
                </label>

                {q.type === "short" && (
                  <input
                    type="text"
                    placeholder={q.placeholder}
                    value={answers[q.id] || ""}
                    onChange={(e) => handleChange(q, e.target.value)}
                    onBlur={() => setTouched((t) => ({ ...t, [q.id]: true }))}
                    className="w-full border border-gray-300 focus:border-indigo-500 rounded-lg px-4 py-2 outline-none transition"
                  />
                )}

                {q.type === "email" && (
                  <input
                    type="email"
                    placeholder={q.placeholder}
                    value={answers[q.id] || ""}
                    onChange={(e) => handleChange(q, e.target.value)}
                    onBlur={() => setTouched((t) => ({ ...t, [q.id]: true }))}
                    className="w-full border border-gray-300 focus:border-indigo-500 rounded-lg px-4 py-2 outline-none transition"
                  />
                )}

                {q.type === "paragraph" && (
                  <textarea
                    placeholder={q.placeholder}
                    value={answers[q.id] || ""}
                    onChange={(e) => handleChange(q, e.target.value)}
                    className="w-full border border-gray-300 focus:border-indigo-500 rounded-lg px-4 py-2 h-28 outline-none transition"
                  />
                )}

                {q.type === "multiple" && (
                  <div className="space-y-2">
                    {q.options.map((opt, i) => (
                      <label
                        key={i}
                        className={`flex items-center gap-2 p-2 rounded-md cursor-pointer border ${
                          answers[q.id] === opt
                            ? "bg-indigo-50 border-indigo-500"
                            : "border-gray-200 hover:bg-gray-50"
                        } transition`}
                      >
                        <input
                          type="radio"
                          name={`q-${q.id}`}
                          checked={answers[q.id] === opt}
                          onChange={() => handleChange(q, opt)}
                          className="text-indigo-600 focus:ring-indigo-500"
                        />
                        <span>{opt}</span>
                      </label>
                    ))}
                  </div>
                )}

                {q.type === "select" && (
                  <select
                    value={answers[q.id] || q.options[0]}
                    onChange={(e) => handleChange(q, e.target.value)}
                    onBlur={() => setTouched((t) => ({ ...t, [q.id]: true }))}
                    className="w-full border border-gray-300 focus:border-indigo-500 rounded-lg px-4 py-2 outline-none transition bg-white"
                  >
                    {q.options.map((opt, i) => (
                      <option key={i} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                )}

                {touched[q.id] &&
                  q.required &&
                  (!answers[q.id] ||
                    answers[q.id].trim() === "" ||
                    answers[q.id] === "Select Degree") && (
                    <p className="text-sm text-red-600 mt-2">
                      This field is required.
                    </p>
                  )}
              </div>
            ))}

            <div className="flex items-center justify-between mt-6">
              <div className="text-sm text-gray-500">* Required</div>
              <button
                className={`px-5 py-2 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition ${
                  loading && "opacity-70 cursor-not-allowed"
                }`}
                type="submit"
                disabled={loading}
              >
                {loading ? "Checking..." : "Submit"}
              </button>
            </div>
          </form>
        </div>
      </div>
      <div>
        <FormFooter />
      </div>
    </div>
  );
}
