function SummaryCards({ database }) {

    const meta = database?.meta || {};

    const cards = [

        {
            title: "Total Questions",
            value: meta.totalQuestions || 0,
            icon: "📚"
        },

        {
            title: "Objective",
            value: meta.objectiveCount || 0,
            icon: "📝"
        },

        {
            title: "True / False",
            value: meta.trueFalseCount || 0,
            icon: "✔️"
        },

        {
            title: "Descriptive",
            value: meta.descriptiveCount || 0,
            icon: "📄"
        }

    ];

    return (

        <section className="analytics-section">

            <h2 className="analytics-title">
                PRAJNA Analytics
            </h2>

            <div className="summary-grid">

                {

                    cards.map(card => (

                        <div
                            key={card.title}
                            className="summary-card"
                        >

                            <div className="summary-icon">

                                {card.icon}

                            </div>

                            <div className="summary-label">

                                {card.title}

                            </div>

                            <div className="summary-value">

                                {card.value.toLocaleString()}

                            </div>

                        </div>

                    ))

                }

            </div>

        </section>

    );

}

export default SummaryCards;