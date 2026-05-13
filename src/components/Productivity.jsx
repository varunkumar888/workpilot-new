import "./Productivity.css";

const Productivity = () => {

    return (
        <div className="productivity-card">
            <h2 className="title">
                Productivity
            </h2>
            <p className="subtitle">
                This week
            </p>
            <div className="progress-section">
                <div className="circle"></div>
                <div className="stats">
                    <h1 className="percentage">
                        87%
                    </h1>
                    <p className="growth">
                        +12% vs last week
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Productivity;