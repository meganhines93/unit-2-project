import { use, useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { DataContext } from '../public/src/context/DataContext.jsx';
import GoBack from '../public/src/common/GoBack.jsx'

const EventReservations = () => {
    const navigate = useNavigate();
    const { allReservations, setAllReservations } = use(DataContext);

    const handleGoToStaffHomePage = () => {
        navigate('/staff');
    };


    return (
    
        <main className="staff-page">
            <GoBack
                    text="Return Staff Home"
                    handleClick={handleGoToStaffHomePage}
                />
            <h1 className="volunteer-application-header">Event Reservations</h1>
            <div className="volunteer-application-subtitle">
            <p>View and manage upcoming cafe event reservations.</p>
            </div>
            <section>
                <table className="staff-table">
                    <thead>
                        <th>First Name</th>
                        <th>Last Name</th>
                        <th>Email</th>
                        <th>Phone Number</th>
                        <th>Number of Guests</th>
                        <th>Event</th>
                    </thead>
                    <tbody>
                        {allReservations.map((reservations) => (
                            <tr key={reservations.id}>
                                <td>{reservations.first_name}</td>
                                <td>{reservations.last_name}</td>
                                <td>{reservations.email}</td>
                                <td>{reservations.phone_number}</td>
                                <td>{reservations.number_of_guests}</td>
                                <td>{reservations.event_id}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </section>
        </main>
    );
};

export default EventReservations;