import { useParams } from "react-router-dom";
import { useState } from "react";
import AnswerForm from "../components/AnswerForm";

function QuestionDetail({
    questions,
    addAnswer,
    deleteAnswer,
    updateAnswer,
}) {
    const { id } = useParams();

    const question = questions.find((q) => q.id === id);
    if (!question) return <h2>Soru bulunamadı</h2>;

    const handleAddAnswer = (answer) => {
        addAnswer(question.id, answer);
    };

    const [editingId, setEditingId] = useState(null);
    const [editName, setEditName] = useState("");
    const [editJob, setEditJob] = useState("");
    const [editText, setEditText] = useState("");

    return (
        <div style={{ padding: "20px" }}>

            {/* SORU */}
            <h2 style={{ textAlign: "left" }}>{question.title}</h2>
            <p style={{ whiteSpace: "pre-wrap", textAlign: "left" }}>{question.text}</p>

            <small>
                {question.category} | {question.topic} |{" "}
                {new Date(question.createdAt).toLocaleString("tr-TR")}
                {question.edited && " | Düzenlendi"}
            </small>

            <hr />

            {/* CEVAP YAZ */}
            <h3>Cevap Yaz</h3>
            <AnswerForm addAnswer={handleAddAnswer} />

            {/* CEVAPLAR */}
            <h3>Cevaplar</h3>

            {!question.answers || question.answers.length === 0 ? (
                <p>Henüz cevap yok</p>
            ) : (
                question.answers.map((a) => (
                    <div
                        key={a.id}
                        style={{
                            textAlign: "left",
                            marginLeft: "15px",
                            marginRight: "15px",
                            border: "1px solid #ddd",
                            padding: "10px",
                            marginBottom: "10px",
                            position: "relative"
                        }}
                    >
                        {editingId === a.id ? (
                            <>
                                <input
                                    value={editName}
                                    onChange={(e) => setEditName(e.target.value)}
                                    placeholder="İsim"
                                    style={{ width: "100%", padding: "6px", boxSizing: "border-box" }}
                                />

                                <br /><br />

                                <input
                                    value={editJob}
                                    onChange={(e) => setEditJob(e.target.value)}
                                    placeholder="Meslek"
                                    style={{ width: "100%", padding: "6px", boxSizing: "border-box" }}
                                />

                                <br /><br />

                                <textarea
                                    value={editText}
                                    onChange={(e) => setEditText(e.target.value)}
                                    style={{
                                        width: "100%",
                                        minHeight: "200px",
                                        padding: "6px",
                                        resize: "vertical",
                                        boxSizing: "border-box",
                                    }}
                                />

                                <br /><br />

                                <button
                                    disabled={!editName.trim() || !editText.trim()}
                                    onClick={() => {
                                        updateAnswer(question.id, a.id, {
                                            name: editName,
                                            job: editJob,
                                            text: editText,
                                        });

                                        setEditingId(null);
                                    }}
                                >
                                    Kaydet
                                </button>
                            </>
                        ) : (
                            <>
                                {/* KAYDETME SONRASI GÖRÜNÜM */}
                                <div style={{
                                    textAlign: "left",
                                    marginLeft: "15px",
                                    marginRight: "15px",
                                    marginBottom: "8px"
                                }}>
                                    <div>
                                        <strong>{a.name}</strong>
                                        {a.job && <span> ({a.job})</span>}
                                    </div>

                                    <small style={{ display: "block", marginTop: "4px" }}>
                                        {new Date(a.createdAt).toLocaleString("tr-TR")}
                                        {a.edited && " | Düzenlendi"}
                                    </small>
                                </div>
                                <p style={{
                                    whiteSpace: "pre-wrap",
                                    textAlign: "left",
                                    marginLeft: "15px",
                                    marginRight: "15px"
                                }}>{a.text}</p>

                                {/* BUTONLAR */}
                                <div
                                    style={{
                                        position: "absolute",
                                        right: "10px",
                                        top: "10px",
                                        display: "flex",
                                        gap: "5px",
                                    }}
                                >
                                    {/* ✏️ */}
                                    <button
                                        onClick={() => {
                                            setEditingId(a.id);
                                            setEditName(a.name);
                                            setEditJob(a.job || "");
                                            setEditText(a.text);
                                        }}
                                        style={{
                                            border: "none",
                                            background: "transparent",
                                            cursor: "pointer",
                                        }}
                                    >
                                        ✏️
                                    </button>

                                    {/* 🗑️ */}
                                    <button
                                        onClick={() =>
                                            deleteAnswer(question.id, a.id)
                                        }
                                        style={{
                                            border: "none",
                                            background: "transparent",
                                            cursor: "pointer",
                                        }}
                                    >
                                        🗑️
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                ))
            )}

        </div>
    );
}

export default QuestionDetail;