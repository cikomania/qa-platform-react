import { Link } from "react-router-dom";

function Home({ questions }) {
    const latestQuestions = [...questions]
        .sort((a, b) => b.createdAt - a.createdAt)
        .slice(0, 10);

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
            <h1>Soru - Cevap Platformu</h1>
            <p> Hoş Geldin! <br /> Kendi sorularını kategoriden uygun konuyu seçerek sorabilirsin.</p>
            <h2> <br />Güncel Sorulara Göz At</h2>
            <br />

            {/* TIKLANABİLİR SORU ALANI (FEED) */}
            {latestQuestions.length === 0 ? (
                <p>Henüz soru yok</p>
            ) : (
                latestQuestions.map((q) => (
                    <Link
                        key={q.id}
                        to={`/${q.category.toLowerCase()}/${q.id}`}
                        style={{ textDecoration: "none", color: "inherit" }}
                    >
                        <div
                            style={{
                                border: "1px solid #ccc",
                                padding: "10px",
                                marginBottom: "10px",
                                cursor: "pointer"
                            }}
                        >
                            <h3 style={{
                                textAlign: "left",
                                marginLeft: "15px",
                                marginRight: "15px"
                            }}>{q.title}</h3>

                            <p style={{
                                textAlign: "left",
                                marginLeft: "15px",
                                marginRight: "15px"
                            }}>{q.text}</p>

                            <br />
                            
                            <small>
                                {q.category} | {q.topic} | {" "}
                                {formatDateTR(q.createdAt)}
                            </small>


                        </div>
                    </Link>
                ))
            )}

        </div>
    );
}

export default Home;