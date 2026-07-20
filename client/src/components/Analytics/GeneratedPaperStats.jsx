function GeneratedPaperStats({ generatedAnalytics }) {

    const stats = [

        {
            title: "Papers Generated",
            value: generatedAnalytics?.papersGenerated || 0
        },

        {
            title: "Total Questions",
            value: generatedAnalytics?.totalQuestions || 0
        },

        {
            title: "Total Marks",
            value: generatedAnalytics?.totalMarks || 0
        },

        {
            title: "Average Questions / Paper",
            value: (
                generatedAnalytics?.averageQuestionsPerPaper || 0
            ).toFixed(2)
        },

        {
            title: "Average Marks / Paper",
            value: (
                generatedAnalytics?.averageMarksPerPaper || 0
            ).toFixed(2)
        }

    ];

    return (

        <section className="analytics-card">

            <h3 className="analytics-card-title">

                Generated Paper Statistics

            </h3>

            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                    gap: "20px",
                    marginTop: "20px"
                }}
            >

                {

                    stats.map((item) => (

                        <div
                            key={item.title}
                            style={{
                                border: "1px solid #dcdcdc",
                                borderRadius: "10px",
                                padding: "20px",
                                textAlign: "center",
                                background: "#ffffff"
                            }}
                        >

                            <div
                                style={{
                                    fontSize: "14px",
                                    color: "#666",
                                    marginBottom: "10px"
                                }}
                            >

                                {item.title}

                            </div>

                            <div
                                style={{
                                    fontSize: "32px",
                                    fontWeight: "bold",
                                    color: "#1D4F9C"
                                }}
                            >

                                {item.value}

                            </div>

                        </div>

                    ))

                }

            </div>

        </section>

    );

}

export default GeneratedPaperStats;