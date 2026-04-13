import { useState } from "react";

function AnswerForm({ addAnswer }) {
    const [name, setName] = useState("");
    const [job, setJob] = useState("");
    const [text, setText] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!name || !text) return;

        const newAnswer = {
            id: Date.now().toString(),
            name,
            job: job || "",
            text,
            createdAt: Date.now(),
            edited: false
        };

        addAnswer(newAnswer);

        setName("");
        setJob("");
        setText("");
    };

    return (
        <form
            onSubmit={handleSubmit}
        >
            <input
                placeholder="İsim"
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={{ padding: "8px", minWidth: "400px" }}
            />

            <br /><br />

            <input
                placeholder="Meslek (Boş Bırakılabilir)"
                value={job}
                onChange={(e) => setJob(e.target.value)}
                style={{ padding: "8px", minWidth: "400px" }}
            />

            <br /><br />

            <textarea
                placeholder="Cevap yazın..."
                value={text}
                onChange={(e) => setText(e.target.value)}
                style={{
                    padding: "8px",
                    minHeight: "100px",
                    minWidth: "400px",
                    maxWidth: "700px",
                    resize: "both"
                }}
            />
            
            <br /><br />

            <button type="submit">Cevapla</button>
        </form>
    );
}

export default AnswerForm;