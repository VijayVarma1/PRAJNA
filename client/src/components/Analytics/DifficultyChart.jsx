import {
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend
} from "recharts";

function DifficultyChart({ generatedAnalytics }) {

    const data = [

        {
            name: "Level 1",
            value: generatedAnalytics?.difficulty?.level1 || 0
        },

        {
            name: "Level 2",
            value: generatedAnalytics?.difficulty?.level2 || 0
        },

        {
            name: "Level 3",
            value: generatedAnalytics?.difficulty?.level3 || 0
        }

    ];

    const COLORS = [
        "#2E8B57",
        "#F39C12",
        "#D9534F"
    ];

    return (

        <section className="analytics-card">

            <h3 className="analytics-card-title">

                Difficulty Distribution

            </h3>

            <ResponsiveContainer
                width="100%"
                height={340}
            >

                <PieChart>

                    <Pie
                        data={data}
                        dataKey="value"
                        nameKey="name"
                        outerRadius={110}
                        label={({ name, value }) => `${name}: ${value}`}
                    >

                        {

                            data.map((entry, index) => (

                                <Cell
                                    key={index}
                                    fill={COLORS[index]}
                                />

                            ))

                        }

                    </Pie>

                    <Tooltip />

                    <Legend />

                </PieChart>

            </ResponsiveContainer>

        </section>

    );

}

export default DifficultyChart;