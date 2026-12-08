import { use, useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { DataContext } from '../../public/src/context/DataContext.jsx';
import GoBack from '../../public/src/common/GoBack.jsx'

const ManageEvents = () => {
    const navigate = useNavigate();

    const handleGoToStaffHomePage = () => {
        navigate('/staff');
    };

    const handleGotToAddEventForm = () => {
        navigate('/addEvent');
    }


    return (
    
        <main className="staff-page">
            <GoBack
                    text="Return Staff Home"
                    handleClick={handleGoToStaffHomePage}
                />
            <h1 className="manage-events-header">Manage Events</h1>
            <div className="manage-events-subtitle">
            <p>Create, edit, and schedule cafe events.</p>
            </div>
            <section>
                <button onClick={handleGotToAddEventForm}>
                            <h3>Add New Event</h3>
                        </button>
            </section>
        </main>
    );
};

export default ManageEvents;