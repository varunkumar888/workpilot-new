import "./Checklist.css";

const Checklist = () => {

    return (

        <div className="checklist-card">
            <div className="checklist-top">
                <h2>Today's checklist</h2>
                <p>2/5 done</p>
            </div>
            <div className="task completed">
                <div className="task-left">
                    <input type="checkbox" checked />
                    <span>Design review with team</span>
                </div>
                <div className="task-right">
                    <button>DESIGN</button>
                    <span>09:30</span>
                </div>
            </div>
            <div className="task completed">
                <div className="task-left">
                    <input type="checkbox" checked />
                    <span>Stand-up meeting</span>
                </div>
                <div className="task-right">
                    <button>MEETING</button>
                    <span>10:00</span>
                </div>
            </div>
            <div className="task">
                <div className="task-left">
                    <input type="checkbox" />
                    <span>Write Q2 marketing brief</span>
                </div>
                <div className="task-right">
                    <button>MARKETING</button>
                    <span>11:30</span>
                </div>
            </div>
            <div className="task">
                <div className="task-left">
                    <input type="checkbox" />
                    <span>Ship onboarding fixes</span>
                </div>
                <div className="task-right">
                    <button>PRODUCT</button>
                    <span>14:00</span>
                </div>
            </div>
            <div className="task">
                <div className="task-left">
                    <input type="checkbox" />
                    <span>Reply to customer emails</span>
                </div>
                <div className="task-right">
                    <button>SUPPORT</button>
                    <span>16:30</span>
                </div>
            </div>
        </div>
    );
};

export default Checklist;