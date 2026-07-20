import html2canvas from "html2canvas";
import jsPDF from "jspdf";

function ExportDashboard() {

    async function exportPdf() {

        const dashboard = document.getElementById("analytics-dashboard");

        if (!dashboard) {
            alert("Analytics dashboard not found.");
            return;
        }

        try {

            const canvas = await html2canvas(dashboard, {
                scale: 2,
                useCORS: true,
                backgroundColor: "#ffffff",
                scrollX: 0,
                scrollY: -window.scrollY
            });

            const imgData = canvas.toDataURL("image/png");

            const pdf = new jsPDF({
                orientation: "landscape",
                unit: "mm",
                format: "a4"
            });

            const pageWidth = pdf.internal.pageSize.getWidth();
            const pageHeight = pdf.internal.pageSize.getHeight();

            const imgWidth = pageWidth;
            const imgHeight = canvas.height * imgWidth / canvas.width;

            let heightLeft = imgHeight;
            let position = 0;

            pdf.addImage(
                imgData,
                "PNG",
                0,
                position,
                imgWidth,
                imgHeight,
                undefined,
                "FAST"
            );

            heightLeft -= pageHeight;

            while (heightLeft > 0) {

                position = heightLeft - imgHeight;

                pdf.addPage();

                pdf.addImage(
                    imgData,
                    "PNG",
                    0,
                    position,
                    imgWidth,
                    imgHeight,
                    undefined,
                    "FAST"
                );

                heightLeft -= pageHeight;
            }

            pdf.save("PRAJNA_Analytics_Report.pdf");

        } catch (err) {
            console.error(err);
            alert("Failed to generate PDF.");
        }
    }

    function exportExcel() {
        alert("Excel export coming soon.");
    }

    return (

        <div className="analytics-card">

            <h2>Export Dashboard</h2>

            <div
                style={{
                    display: "flex",
                    gap: "12px",
                    marginTop: "20px",
                    flexWrap: "wrap"
                }}
            >

                <button
                    className="btn-primary"
                    onClick={exportPdf}
                >
                    📄 Export PDF
                </button>

                <button
                    className="btn-secondary"
                    onClick={exportExcel}
                >
                    📊 Export Excel
                </button>

            </div>

        </div>

    );
}

export default ExportDashboard;