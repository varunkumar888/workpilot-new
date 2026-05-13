import "./Goals.css";

const Goals = () => {

    return (
        <div className="goals-card">
            <div className="goals-top">
                <h2>Daily goals</h2>
                <p>3 active</p>
            </div>
            <div className="goal">
                <div className="goal-info">
                    <span>Read 30 pages</span>
                    <span>70%</span>
                </div>
                <div className="progress-bar">
                    <div
                        className="progress"
                        style={{ width: "70%" }}
                    ></div>
                </div>
            </div>
            <div className="goal">
                <div className="goal-info">
                    <span>Workout 4×/week</span>
                    <span>45%</span>
                </div>
                <div className="progress-bar">
                    <div
                        className="progress"
                        style={{ width: "45%" }}
                    ></div>
                </div>
            </div>
            <div className="goal">
                <div className="goal-info">
                    <span>Deep work 5h</span>
                    <span>88%</span>
                </div>
                <div className="progress-bar">
                    <div
                        className="progress"
                        style={{ width: "88%" }}
                    ></div>
                </div>
            </div>
        </div>
    );
};

export default Goals;