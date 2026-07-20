import { useMemo, useState } from "react";

function GenerateQuestionPapers({

                                    database,

                                    setGeneratedAnalytics

                                }) {

    const meta = database.meta;

    const [papers, setPapers] = useState(10);
    const [loading, setLoading] = useState(false);

    const [config, setConfig] = useState({

        objective: {
            level1: 5,
            level2: 10,
            level3: 5,
            marks: 1
        },

        trueFalse: {
            level1: 4,
            level2: 3,
            level3: 3,
            marks: 1
        },

        descriptive: {
            level1: 2,
            level2: 2,
            level3: 1,
            marks: 5
        }

    });

    function update(section, field, value) {

        setConfig(prev => ({

            ...prev,

            [section]: {

                ...prev[section],

                [field]: Number(value)

            }

        }));

    }

    const totalMarks = useMemo(() => {

        return (

            (
                config.objective.level1 +
                config.objective.level2 +
                config.objective.level3
            ) * config.objective.marks +

            (
                config.trueFalse.level1 +
                config.trueFalse.level2 +
                config.trueFalse.level3
            ) * config.trueFalse.marks +

            (
                config.descriptive.level1 +
                config.descriptive.level2 +
                config.descriptive.level3
            ) * config.descriptive.marks

        );

    }, [config]);

    async function generate() {

        try {

            setLoading(true);

            const response = await fetch(

                "http://localhost:3000/api/questions/generate",

                {

                    method: "POST",

                    headers: {

                        "Content-Type": "application/json"

                    },

                    body: JSON.stringify({

                        numberOfPapers: papers,

                        objective: config.objective,

                        trueFalse: config.trueFalse,

                        descriptive: config.descriptive

                    })

                }

            );

            if (!response.ok) {

                throw new Error(

                    "Failed to generate question papers."

                );

            }

            const result = await response.json();

            const {

                jobId,

                analytics

            } = result.data;

            setGeneratedAnalytics(

                analytics

            );

            window.open(

                `http://localhost:3000/api/questions/download/${jobId}`,

                "_blank"

            );

            alert(

                "Question papers generated successfully."

            );

        }

        catch (error) {

            console.error(error);

            alert(error.message);

        }

        finally {

            setLoading(false);

        }

    }
    function Section(title, key, available) {

        return (

            <div
                style={{
                    border: "1px solid #ddd",
                    borderRadius: 8,
                    padding: 25,
                    marginBottom: 25
                }}
            >

                <h3>{title}</h3>

                <p>

                    Available Questions : {available}

                </p>

                <table>

                    <tbody>

                    <tr>

                        <td>Level 1</td>

                        <td>

                            <input
                                type="number"
                                value={config[key].level1}
                                onChange={(e)=>update(
                                    key,
                                    "level1",
                                    e.target.value
                                )}
                            />

                        </td>

                    </tr>

                    <tr>

                        <td>Level 2</td>

                        <td>

                            <input
                                type="number"
                                value={config[key].level2}
                                onChange={(e)=>update(
                                    key,
                                    "level2",
                                    e.target.value
                                )}
                            />

                        </td>

                    </tr>

                    <tr>

                        <td>Level 3</td>

                        <td>

                            <input
                                type="number"
                                value={config[key].level3}
                                onChange={(e)=>update(
                                    key,
                                    "level3",
                                    e.target.value
                                )}
                            />

                        </td>

                    </tr>

                    <tr>

                        <td>Marks / Question</td>

                        <td>

                            <input
                                type="number"
                                value={config[key].marks}
                                onChange={(e)=>update(
                                    key,
                                    "marks",
                                    e.target.value
                                )}
                            />

                        </td>

                    </tr>

                    </tbody>

                </table>

            </div>

        );

    }

    return (

        <div>

            <h2>

                Generate Question Papers

            </h2>

            <br />

            <label>

                Number of Papers

            </label>

            <br /><br />

            <input
                type="number"
                value={papers}
                onChange={(e)=>setPapers(Number(e.target.value))}
            />

            <br /><br />

            {

                Section(
                    "Objective Questions",
                    "objective",
                    meta.objectiveCount
                )

            }

            {

                Section(
                    "True / False Questions",
                    "trueFalse",
                    meta.trueFalseCount
                )

            }

            {

                Section(
                    "Descriptive Questions",
                    "descriptive",
                    meta.descriptiveCount
                )

            }

            <h2>

                Total Marks : {totalMarks}

            </h2>

            <br />

            <button
                onClick={generate}
                disabled={loading}
            >

                {loading ? "Generating..." : "Generate Question Papers"}

            </button>

        </div>

    );

}

export default GenerateQuestionPapers;