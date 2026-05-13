import "./WeeklyProgress.css";

const WeeklyProgress = () => {

    return (
        <div className="weekly-card">
            <div className="weekly-top">
                <h2>Weekly progress</h2>
                <p>7 days</p>
            </div>
            <div className="week-days">
                <span>Mon</span>
                <span>Tue</span>
                <span>Wed</span>
                <span>Thu</span>
                <span>Fri</span>
                <span>Sat</span>
                <span>Sun</span>
            </div>
        </div>
    );
};

export default WeeklyProgress;