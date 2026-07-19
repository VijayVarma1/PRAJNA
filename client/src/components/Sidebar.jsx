function Sidebar({ activePage, setActivePage }) {

    return (

        <aside className="sidebar">

            <button
                className={activePage === "upload" ? "active" : ""}
                onClick={() => setActivePage("upload")}
            >
                📁 Upload Question Bank
            </button>

            <button
                className={activePage === "generate" ? "active" : ""}
                onClick={() => setActivePage("generate")}
            >
                📝 Generate Question Papers
            </button>

            <button
                className={activePage === "preview" ? "active" : ""}
                onClick={() => setActivePage("preview")}
            >
                👁 Preview
            </button>

        </aside>

    );

}

export default Sidebar;