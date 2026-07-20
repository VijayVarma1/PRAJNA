import {
    SummaryCards,
    QuestionTypeChart,
    DifficultyChart,
    ProcedureChart,
    GeneratedPaperStats,
    ExportDashboard
} from "../components/analytics";

import "../styles/analytics.css";

function Analytics({

                       database,

                       generatedAnalytics

                   }) {

    return (

        <div
            id="analytics-dashboard"
            className="analytics-page"
        >

            <SummaryCards
                database={database}
                generatedAnalytics={generatedAnalytics}
            />

            <QuestionTypeChart
                generatedAnalytics={generatedAnalytics}
            />

            <DifficultyChart
                generatedAnalytics={generatedAnalytics}
            />

            <ProcedureChart
                generatedAnalytics={generatedAnalytics}
            />

            <GeneratedPaperStats
                generatedAnalytics={generatedAnalytics}
            />

            <ExportDashboard
                generatedAnalytics={generatedAnalytics}
            />

        </div>

    );

}

export default Analytics;