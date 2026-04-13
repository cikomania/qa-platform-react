import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Math from "./pages/Math";
import Physics from "./pages/Physics";
import QuestionDetail from "./pages/QuestionDetail";
import About from "./pages/About";
import Navbar from "./components/Navbar";

function App() {
  const [questions, setQuestions] = useState(() => {
    const saved = localStorage.getItem("questions");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("questions", JSON.stringify(questions));
  }, [questions]);

  const addQuestion = (newQuestion) => {
    setQuestions((prev) => [newQuestion, ...prev]);
  };

  const updateQuestion = (id, updatedData) => {
    setQuestions((prev) =>
      prev.map((q) =>
        q.id === id
          ? { ...q, ...updatedData, edited: true }
          : q
      )
    );
  };

  const deleteQuestion = (id) => {
    setQuestions((prev) => prev.filter((q) => q.id !== id));
  };

  const addAnswer = (questionId, answer) => {
    setQuestions((prev) =>
      prev.map((q) =>
        q.id === questionId
          ? { ...q, answers: [answer, ...q.answers] }
          : q
      )
    );
  };

  const updateAnswer = (questionId, answerId, updatedData) => {
    setQuestions((prev) =>
      prev.map((q) =>
        q.id === questionId
          ? {
            ...q,
            answers: q.answers.map((a) =>
              a.id === answerId
                ? { ...a, ...updatedData, edited: true }
                : a
            ),
          }
          : q
      )
    );
  };

  const deleteAnswer = (questionId, answerId) => {
    setQuestions((prev) =>
      prev.map((q) =>
        q.id === questionId
          ? {
            ...q,
            answers: q.answers.filter((a) => a.id !== answerId),
          }
          : q
      )
    );
  };

  return (
    <div className="page-wrapper">
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home questions={questions} />} />

          <Route
            path="/matematik"
            element={
              <Math
                questions={questions}
                addQuestion={addQuestion}
                deleteQuestion={deleteQuestion}
                updateQuestion={updateQuestion}
              />
            }
          />

          <Route
            path="/fizik"
            element={
              <Physics
                questions={questions}
                addQuestion={addQuestion}
                deleteQuestion={deleteQuestion}
                updateQuestion={updateQuestion}
              />
            }
          />

          <Route
            path="/:category/:id"
            element={
              <QuestionDetail
                questions={questions}
                addAnswer={addAnswer}
                updateAnswer={updateAnswer}
                deleteAnswer={deleteAnswer}
              />
            }
          />

          <Route path="/hakkimda" element={<About />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;