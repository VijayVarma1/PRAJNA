import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    LabelList
} from "recharts";

function QuestionTypeChart({ generatedAnalytics }) {

    const data = [

        {
            name: "Objective",
            value: generatedAnalytics?.questionTypes?.objective || 0
        },

        {
            name: "True / False",
            value: generatedAnalytics?.questionTypes?.trueFalse || 0
        },

        {
            name: "Descriptive",
            value: generatedAnalytics?.questionTypes?.descriptive || 0
        }

    ];

    return (

        <section className="analytics-card">

            <h3 className="analytics-card-title">

                Question Type Distribution

            </h3>

            <ResponsiveContainer
                width="100%"
                height={320}
            >

                <BarChart
                    data={data}
                    margin={{
                        top: 30,
                        right: 20,
                        left: 10,
                        bottom: 10
                    }}
                >

                    <CartesianGrid strokeDasharray="3 3" />

                    <XAxis dataKey="name" />

                    <YAxis allowDecimals={false} />

                    <Tooltip />

                    <Bar
                        dataKey="value"
                        fill="#1D4F9C"
                        radius={[6, 6, 0, 0]}
                    >

                        <LabelList
                            dataKey="value"
                            position="top"
                            fontSize={14}
                        />

                    </Bar>

                </BarChart>

            </ResponsiveContainer>

        </section>

    );

}

export default QuestionTypeChart;