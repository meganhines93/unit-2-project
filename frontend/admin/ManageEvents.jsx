import { use, useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { DataContext } from '../public/src/context/DataContext.jsx';
import GoBack from '../public/src/common/GoBack.jsx'

const ManageEvents = () => {
    const navigate = useNavigate();

    const handleGoToStaffHomePage = () => {
        navigate('/staff');
    };


    return (
    
        <main className="manage-events-page">
            <GoBack
                    text="Return Staff Home"
                    handleClick={handleGoToStaffHomePage}
                />
            <h1 className="manage-events-header">Manage Events</h1>
            <div className="manage-events-subtitle">
            <p>Create, edit, and schedule cafe events.</p>
            </div>
            <section>
            </section>
        </main>
    );
};

export default ManageEvents;