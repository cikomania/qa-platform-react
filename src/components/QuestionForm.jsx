import { useState } from "react";

function QuestionForm({ category, topics, addQuestion }) {
    const [title, setTitle] = useState("");
    const [text, setText] = useState("");
    const [topic, setTopic] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!title || !text || !topic) return;

        const newQuestion = {
            id: Date.now().toString(),
            title,
            text,
            category,
            topic,
            createdAt: Date.now(),
            edited: false,
            answers: []
        };

        addQuestion(newQuestion);

        setTitle("");
        setText("");
        setTopic("");
    };

    return (
        <form
            onSubmit={handleSubmit}
        >

            {/* BAŞLIK */}
            <input
                type="text"
                placeholder="Soru Başlığı"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                style={{ padding: "8px", minWidth: "400px" }}
            />

            <br /><br />

            {/* SORU */}
            <textarea
                placeholder="Sorunu yaz..."
                value={text}
                onChange={(e) => setText(e.target.value)}
                style={{
                    padding: "8px",
                    minHeight: "100px",
                    minWidth: "400px",
                    maxHeight: "400px",
                    maxWidth: "700px",
                    resize: "both"
                }}
            />

            <br /><br />

            {/* KONU SEÇİM */}
            <small>Konu seç:</small>
            
            <br />

            <select value={topic} onChange={(e) => setTopic(e.target.value)}>
                <option value="">Seçiniz</option>
                {topics.map((t) => (
                    <option key={t} value={t}>
                        {t}
                    </option>
                ))}
            </select>

            <br /><br />

            <button type="submit">Soru Sor</button>
        </form>
    );
}

export default QuestionForm;