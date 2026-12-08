import { use, useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { DataContext } from '../public/src/context/DataContext.jsx';
import GoBack from '../public/src/common/GoBack.jsx'

const VolunteerApplications = () => {
    const navigate = useNavigate();

    const handleGoToStaffHomePage = () => {
        navigate('/staff');
    };


    return (
    
        <main className="volunteer-application-page">
            <GoBack
                    text="Return Staff Home"
                    handleClick={handleGoToStaffHomePage}
                />
            <h1 className="volunteer-application-header">Volunteer Applications</h1>
            <div className="volunteer-application-subtitle">
            <p>Review volunteer applications.</p>
            </div>
            <section>
            </section>
        </main>
    );
};

export default VolunteerApplications;