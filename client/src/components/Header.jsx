function Header({ database }) {

    return (

        <header className="header">

            <div>

                <h1>PRAJNA</h1>

                <p>Universal Question Paper Generator</p>

            </div>

            <div className="header-stats">

                <div>

                    <strong>Objective</strong>

                    <br />

                    {database ? database.meta.objectiveCount : 0}

                </div>

                <div>

                    <strong>True / False</strong>

                    <br />

                    {database ? database.meta.trueFalseCount : 0}

                </div>

                <div>

                    <strong>Descriptive</strong>

                    <br />

                    {database ? database.meta.descriptiveCount : 0}

                </div>

            </div>

        </header>

    );

}

export default Header;