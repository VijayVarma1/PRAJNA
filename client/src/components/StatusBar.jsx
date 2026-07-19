function StatusBar({ database }) {

    return (

        <footer className="statusbar">

            {database
                ? `Question Bank Loaded | Total Questions : ${database.meta.totalQuestions}`
                : "Question Bank Not Loaded"}

        </footer>

    );

}

export default StatusBar;