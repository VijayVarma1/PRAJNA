import { useEffect, useState } from "react";

import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import StatusBar from "./components/StatusBar";

import UploadQuestionBank from "./pages/UploadQuestionBank";
import GenerateQuestionPapers from "./pages/GenerateQuestionPapers";
import Analytics from "./pages/Analytics";

import "./styles/layout.css";

function App() {

    const emptyDatabase = {

        meta: {

            version: 1,
            lastUpdated: "",

            objectiveCount: 0,
            trueFalseCount: 0,
            descriptiveCount: 0,
            totalQuestions: 0

        },

        objectiveQuestions: [],
        trueFalseQuestions: [],
        descriptiveQuestions: [],
        procedureList: []

    };

    const [database, setDatabase] = useState(emptyDatabase);
    const [generatedAnalytics, setGeneratedAnalytics] = useState(null);

    const [activePage, setActivePage] = useState("upload");

    useEffect(() => {

        // Do nothing on startup.
        // Wait until the user uploads a Question Bank.

    }, []);

    async function loadQuestions() {

        try {

            const response = await fetch(
                "http://localhost:3000/api/questions"
            );

            const json = await response.json();

            if (json.success && json.data) {

                setDatabase(json.data);

            }
            else {

                setDatabase(emptyDatabase);

            }

        }
        catch (error) {

            console.log(error);

            setDatabase(emptyDatabase);

        }

    }

    return (

        <div className="app">

            <Header
                database={database}
            />

            <div className="main-layout">

                <Sidebar
                    activePage={activePage}
                    setActivePage={setActivePage}
                />

                <main className="content">

                    {

                        activePage === "upload" &&

                        <UploadQuestionBank
                            refreshDatabase={loadQuestions}
                            database={database}
                        />

                    }

                    {

                        activePage === "generate" &&

                        <GenerateQuestionPapers
                            database={database}
                            setGeneratedAnalytics={setGeneratedAnalytics}
                        />

                    }

                    {

                        activePage === "analytics" &&

                        <Analytics
                            database={database}
                            generatedAnalytics={generatedAnalytics}
                        />

                    }

                </main>

            </div>

            <StatusBar
                database={database}
            />

        </div>

    );

}

export default App;