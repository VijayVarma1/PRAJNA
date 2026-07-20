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

function ProcedureChart({ generatedAnalytics }) {

    const procedures =
        generatedAnalytics?.procedures || {};

    const data = Object.entries(procedures)
        .map(([procedure, count]) => ({
            procedure,
            count
        }))
        .sort((a, b) => b.count - a.count);

    // Give every procedure some width.
    // If there are many procedures, the chart becomes wider
    // and can be scrolled horizontally.
    const chartWidth = Math.max(
        1000,
        data.length * 80
    );

    return (

        <section className="analytics-card">

            <h3 className="analytics-card-title">

                Procedure Coverage

            </h3>

            <div
                style={{
                    width: "100%",
                    overflowX: "auto"
                }}
            >

                <div
                    style={{
                        width: chartWidth,
                        height: 550
                    }}
                >

                    <ResponsiveContainer
                        width="100%"
                        height="100%"
                    >

                        <BarChart
                            data={data}
                            margin={{
                                top: 30,
                                right: 30,
                                left: 20,
                                bottom: 180
                            }}
                        >

                            <CartesianGrid
                                strokeDasharray="3 3"
                            />

                            <XAxis
                                dataKey="procedure"
                                interval={0}
                                angle={-45}
                                textAnchor="end"
                                height={150}
                                tick={{
                                    fontSize: 11
                                }}
                            />

                            <YAxis
                                allowDecimals={false}
                                label={{
                                    value: "Number of Questions",
                                    angle: -90,
                                    position: "insideLeft"
                                }}
                            />

                            <Tooltip />

                            <Bar
                                dataKey="count"
                                fill="#1D4F9C"
                                radius={[6, 6, 0, 0]}
                            >

                                <LabelList
                                    dataKey="count"
                                    position="top"
                                />

                            </Bar>

                        </BarChart>

                    </ResponsiveContainer>

                </div>

            </div>

        </section>

    );

}

export default ProcedureChart;