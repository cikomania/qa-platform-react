import { useState } from "react";
import QuestionForm from "../components/QuestionForm";
import { Link } from "react-router-dom";

function Physics({ questions, addQuestion, deleteQuestion, updateQuestion }) {
    const [selectedTopic, setSelectedTopic] = useState(null);

    const [editingId, setEditingId] = useState(null);
    const [editTitle, setEditTitle] = useState("");
    const [editText, setEditText] = useState("");

    const topics = ["Vektörler", "Kuvvet ve Hareket", "Basit Makineler", "Newton Yasaları", "İş, Güç ve Enerji", "Isı, Sıcaklık ve Termodinamik",
        "Optik", "Elektrik", "Manyetizma", "Tork ve Denge", "Madde ve Özellikleri", "Elektrostatik", "Basınç ve Kaldırma Kuvveti",
        "Dalgalar ve Ses", "Atom Fiziği ve Radyoaktivite", "Modern Fizik"];

    const sortedTopics = [...topics].sort((a, b) =>
        a.localeCompare(b, "tr")
    );

    const physicsQuestions = questions
        .filter((q) => q.category === "Fizik")
        .sort((a, b) => b.createdAt - a.createdAt);

    const filteredQuestions = selectedTopic
        ? physicsQuestions.filter((q) => q.topic === selectedTopic)
        : physicsQuestions;

    const formatDateTR = (timestamp) => {
        const date = new Date(Number(timestamp));

        return date.toLocaleString("tr-TR", {
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    return (
        <div>
            <h1 style={{ textAlign: "center" }}>Fizik</h1>

            <QuestionForm
                category="Fizik"
                topics={sortedTopics}
                addQuestion={addQuestion}
            />

            <h3>Aşağıda bulunan konulardan seçerek sorulara göz atın</h3>

            {/* KONULAR */}
            <div style={{
                display: "flex",
                justifyContent: "center",
                gap: "10px",
                marginBottom: "20px",
                flexWrap: "wrap"
            }}>
                <button onClick={() => setSelectedTopic(null)}>Tümü</button>

                {sortedTopics.map((t) => (
                    <button key={t} onClick={() => setSelectedTopic(t)}>
                        {t}
                    </button>
                ))}
            </div>

            {/* SORULAR */}
            <div style={{ marginTop: "30px" }}>
                <h2>Sorular</h2>

                {filteredQuestions.length === 0 ? (
                    <p>Bu konuda sorulmuş soru henüz yok</p>
                ) : (
                    filteredQuestions.map((q) => (
                        <div
                            key={q.id}
                            style={{
                                position: "relative",
                                border: "1px solid #ccc",
                                padding: "10px",
                                marginBottom: "10px",
                            }}
                        >

                            {/* DÜZELTME MODU */}
                            {editingId === q.id ? (
                                <>
                                    <input
                                        value={editTitle}
                                        onChange={(e) => setEditTitle(e.target.value)}
                                        style={{
                                            padding: "6px",
                                            width: "100%",
                                            boxSizing: "border-box"
                                        }}
                                    />

                                    <br /><br />

                                    <textarea
                                        value={editText}
                                        onChange={(e) => setEditText(e.target.value)}
                                        style={{
                                            padding: "6px",
                                            width: "100%",
                                            minHeight: "100px",
                                            resize: "vertical",
                                            boxSizing: "border-box"
                                        }}
                                    />

                                    <br /><br />

                                    <button
                                        onClick={() => {
                                            updateQuestion(q.id, {
                                                title: editTitle,
                                                text: editText,
                                            });
                                            setEditingId(null);
                                        }}
                                        disabled={!editTitle.trim() || !editText.trim()}
                                    >
                                        Kaydet
                                    </button>
                                </>
                            ) : (
                                <>
                                    {/* TIKLANABİLİR SORU ALANI */}
                                    <Link
                                        to={`/${q.category.toLowerCase()}/${q.id}`}
                                        style={{ textDecoration: "none", color: "inherit" }}
                                    >
                                        <div style={{ cursor: "pointer" }}>
                                            <h3 style={{
                                                textAlign: "left",
                                                marginLeft: "15px",
                                                marginRight: "15px"
                                            }}>{q.title}</h3>

                                            <p style={{
                                                whiteSpace: "pre-wrap",
                                                textAlign: "left",
                                                marginLeft: "15px",
                                                marginRight: "15px"
                                            }}>{q.text}</p>

                                            <br />

                                            <small style={{
                                                display: "block",
                                                textAlign: "left",
                                                marginLeft: "15px",
                                                marginRight: "15px"
                                            }}>
                                                {q.topic} |{" "}
                                                {formatDateTR(q.createdAt)}
                                                {q.edited && " | Düzenlendi"}
                                            </small>
                                        </div>
                                    </Link>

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
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setEditingId(q.id);
                                                setEditTitle(q.title);
                                                setEditText(q.text);
                                            }}
                                            style={{ border: "none", background: "transparent", cursor: "pointer" }}
                                        >
                                            ✏️
                                        </button>

                                        {/* 🗑️ */}
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                deleteQuestion(q.id);
                                            }}
                                            style={{ border: "none", background: "transparent", cursor: "pointer" }}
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

        </div>
    );
}

export default Physics;