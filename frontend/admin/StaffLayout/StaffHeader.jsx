import { Link } from 'react-router';

 const handleGoToHomePage = () => {
        navigate('/');
    }

const StaffHeader = ({ goToPublicSite }) => {
    return (
        <header className="header">
            <div className="header-content">
                <img
                    className="the-daily-purr-logo"
                    src="https://ik.imagekit.io/bbk3azqkom/ChatGPT%20Image%20Aug%2017,%202026,%2009_57_15%20AM.png"
                    alt="The Daily Purr Cat Cafe"
                />
                <button type="button" onClick={goToPublicSite}>
                    View Public Site
                </button>
            </div>
        </header>
    );
}

export default StaffHeader;