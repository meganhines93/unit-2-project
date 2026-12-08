import { use, useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { DataContext } from '../public/src/context/DataContext.jsx';
import GoBack from '../public/src/common/GoBack.jsx'

const AdoptionApplications = () => {
    const navigate = useNavigate();

    const handleGoToStaffHomePage = () => {
        navigate('/staff');
    };




    return (
    
        <main className="adoption-application-page">
            <GoBack
                    text="Return Staff Home"
                    handleClick={handleGoToStaffHomePage}
                />
            <h1 className="adoption-application-header">Adoption Applications</h1>
            <div className="adoption-application-subtitle">
            <p>Review, update, and take action on applications.</p>
            </div>
            <section>
            </section>
        </main>
    );
};

export default AdoptionApplications;