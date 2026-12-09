import { useState } from "react";
import Button from '../public/src/forms/input/Button';
import { useNavigate } from "react-router";

 
const StaffHomePage = () => {
    const navigate = useNavigate();

const handleGoToManageCats = () =>{
    navigate ('/ManageCats')
};

const handleGoToAdoptionApplications = () =>{
    navigate ('/AdoptionApplications')
};

const handleGoToManageCafe = () =>{
    navigate ('/ManageCafe')
};

const handleGoToVolunteerApplications = () =>{
    navigate ('/VolunteerApplications')
};

const handleGoToManageEvents = () =>{
    navigate ('/ManageEvents')
};

const handleGoToEventReservations = () =>{
    navigate ('/EventReservations')
};

    return(
            <main className='staff-home-page'>
                <h1 className="staff-home-page-h1">Welcome to The Daily Purr Staff Dashboard</h1>

                <section className='staff-home-section'>
                    <img
                    className="staff-home-page-image"
                    src=""
                    alt="The Daily Purr Cat Cafe Lounge"
                    />
                    <div className="home-page-content">
                     <h2>Manage cats, menu items, and events, or review adoption and volunteer applications.</h2>
                    </div>
                </section>
                <section className='staff-nav-buttons'>
                    <div>
                        <button onClick={handleGoToManageCats}>
                            <h3>Manage Cats</h3>
                            <p>Update cat profiles, availability and cat notes.</p>
                        </button>
                    </div>
                    <div>
                        <button onClick={handleGoToManageCafe}>
                            <h3>Manage Cafe Menu</h3>
                            <p>Create, edit cat profiles, availability and cat notes.</p>
                        </button>
                    </div>
                    <div>
                        <button onClick={handleGoToManageEvents}>
                            <h3>Manage Events</h3>
                            <p>Create, edit, and schedule cafe events.</p>
                        </button>
                    </div>
                    <div>
                        <button onClick={handleGoToAdoptionApplications}>
                            <h3>Adoption Applications</h3>
                            <p>Review, update, and take action on applications.</p>
                        </button>
                    </div>
                    <div>
                        <button onClick={handleGoToVolunteerApplications}>
                            <h3>Volunteer Applications</h3>
                            <p>Review volunteer applications.</p>
                        </button>
                    </div>
                    <div>
                        <button onClick={handleGoToEventReservations}>
                            <h3>Event Reservations</h3>
                            <p>View and manage upcoming cafe event reservations.</p>
                        </button>
                    </div>
                </section>
        </main>
    );
}

export default StaffHomePage;