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
            <main className='staff-page'>
                <section className='staff-page-subtitle'>
                    <img
                    className="staff-home-page-image"
                    src="https://ik.imagekit.io/bbk3azqkom/The%20Daily%20Purr%20caf%C3%A9%20dashboard.png"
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
                            <p>Add and edit cat profiles and update availability.</p>
                        </button>
                    </div>
                    <div>
                        <button onClick={handleGoToManageCafe}>
                            <h3>Manage Cafe Menu</h3>
                            <p>Add, edit, and delete café menu items.</p>
                        </button>
                    </div>
                    <div>
                        <button onClick={handleGoToManageEvents}>
                            <h3>Manage Events</h3>
                            <p>Add and delete upcoming café events.</p>
                        </button>
                    </div>
                    <div>
                        <button onClick={handleGoToAdoptionApplications}>
                            <h3>Adoption Applications</h3>
                            <p>Review submitted adoption applications.</p>
                        </button>
                    </div>
                    <div>
                        <button onClick={handleGoToVolunteerApplications}>
                            <h3>Volunteer Applications</h3>
                            <p>Review submitted volunteer applications.</p>
                        </button>
                    </div>
                    <div>
                        <button onClick={handleGoToEventReservations}>
                            <h3>Event Reservations</h3>
                            <p>View reservations for upcoming café events.</p>
                        </button>
                    </div>
                </section>
        </main>
    );
}

export default StaffHomePage;