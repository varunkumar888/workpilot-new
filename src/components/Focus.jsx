import "./Focus.css";

const Focus = () => {

    return (
        <div className="focus-card">
            <h2>Focus score</h2>
            <p className="focus-subtitle">
                Avg deep-work today
            </p>
            <div className="focus-content">
                <div className="focus-circle"></div>
                <div>
                    <h1 className="focus-percent">
                        72%
                    </h1>
                    <p className="focus-time">
                        3h 24m focused
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Focus;