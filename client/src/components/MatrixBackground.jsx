import "./../styles/MatrixBackground.css";

const WORDS = [
    "PRAJNA",
    "QUESTION",
    "ANSWER",
    "ANALYTICS",
    "UPLOAD",
    "PDF",
    "OBJECTIVE",
    "TRUE/FALSE",
    "DESCRIPTIVE",
    "LEVEL 1",
    "LEVEL 2",
    "LEVEL 3",
    "SAFETY",
    "PROCEDURE",
    "HIRA",
    "LOTO",
    "PPE",
    "HOT WORK",
    "CONFINED SPACE",
    "RISK",
    "PERMIT",
    "ISSUER",
    "ACCEPTOR",
    "AI"
];

function randomWord() {
    return WORDS[Math.floor(Math.random() * WORDS.length)];
}

function MatrixBackground({ children }) {

    const words = Array.from({ length: 120 }, (_, index) => {

        const left = Math.random() * 100;

        const delay = Math.random() * 18;

        const duration = 12 + Math.random() * 16;

        const size = 14 + Math.random() * 22;

        const opacity = 0.12 + Math.random() * 0.28;

        const rotate = -8 + Math.random() * 16;

        return (
            <span
                key={index}
                className="matrix-word"
                style={{
                    left: `${left}%`,
                    fontSize: `${size}px`,
                    animationDelay: `-${delay}s`,
                    animationDuration: `${duration}s`,
                    opacity,
                    transform: `rotate(${rotate}deg)`
                }}
            >
                {randomWord()}
            </span>
        );

    });

    return (

        <div className="matrix-container">

            <div className="matrix-rain">

                {words}

            </div>

            <div className="upload-panel">

                {children}

            </div>

        </div>

    );

}

export default MatrixBackground;