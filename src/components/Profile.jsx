import { useEffect, useState } from "react";
import "./Profile.css";

const Profile = () => {
    const [date, setDate] = useState(new Date());
    useEffect(() => {
        const timerId = setInterval(() => {
            setDate(new Date());
        }, 1000);
        return () => {
            clearInterval(timerId);
        };
    }, []);
    return (
        <div className="profile-card">
            <div className="profile-left">
                <p className="date">
                    {date.toLocaleDateString()}
                </p>
                <h1 className="greeting">
                    Good morning, Varun 👋
                </h1>
                <p className="description">
                    You have 5 tasks and 2 meetings scheduled today.
                </p>
                <div className="profile-info">
                    <div className="avatar">
                        V
                        <div className="online-dot"></div>
                    </div>
                    <div>
                        <h3 className="name">
                            Varun Kumar
                        </h3>
                        <p className="role">
                            Product Designer
                        </p>
                    </div>
                </div>
            </div>
            <div className="time-card">
                <p className="time-title">
                    Local time
                </p>
                <h2 className="live-time">
                    {date.toLocaleTimeString()}
                </h2>
                <p className="live-date">
                    {date.toLocaleDateString()}
                </p>
            </div>
        </div>
    );
};

export default Profile;