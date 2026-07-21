import { useState } from "react";
import MatrixBackground from "../components/MatrixBackground";

function UploadQuestionBank({ refreshDatabase }) {

    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);

    async function uploadQuestionBank() {

        if (!file) {
            alert("Please select the Universal Question Bank.");
            return;
        }

        const formData = new FormData();
        formData.append("file", file);

        setLoading(true);

        try {

            const response = await fetch(
                "http://localhost:3000/api/questions/import",
                {
                    method: "POST",
                    body: formData
                }
            );

            const json = await response.json();

            alert(json.message);

            refreshDatabase();

        }
        catch {

            alert("Unable to upload Question Bank.");

        }

        setLoading(false);

    }

    return (

        <MatrixBackground>

            <div className="upload-card">

                <h2>
                    Upload Question Bank
                </h2>

                <input
                    type="file"
                    accept=".xlsx"
                    onChange={(e) => setFile(e.target.files[0])}
                />

                <button
                    onClick={uploadQuestionBank}
                    disabled={loading}
                >
                    {
                        loading
                            ? "Uploading..."
                            : "Upload Question Bank"
                    }
                </button>

            </div>

        </MatrixBackground>

    );

}

export default UploadQuestionBank;