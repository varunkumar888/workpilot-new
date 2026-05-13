import "./QuickNote.css";

const QuickNote = () => {

    return (
        <div className="quick-note">
            <h2>Quick note</h2>
            <p>Capture a thought</p>
            <textarea
                defaultValue="Remember to follow up with the design system team about token migration."
            ></textarea>
        </div>
    );
};

export default QuickNote;