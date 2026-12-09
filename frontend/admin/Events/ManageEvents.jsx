import { use, useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { DataContext } from '../../public/src/context/DataContext.jsx';
import GoBack from '../../public/src/common/GoBack.jsx'

const ManageEvents = () => {
    const navigate = useNavigate();
    const { allEvents, eventsError } = use(DataContext);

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

            <section>
                <table>
                    <thread>
                        <th>title</th>
                        <th>date</th>
                        <th>time</th>
                        <th>price</th>
                        <th>capacity</th>
                        <th>category</th>
                    </thread>
                    <tbody>
                        {allEvents.map((events) => (
                            <tr key={events.id}>
                                <td>{events.title}</td>
                                <td>{events.time}</td>
                                <td>{events.price}</td>
                                <td>{events.capacity}</td>
                                <td>{events.category}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </section>
        </main>
    );
};

export default ManageEvents;