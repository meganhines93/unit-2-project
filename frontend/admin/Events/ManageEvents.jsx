import { use, useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { DataContext } from '../../public/src/context/DataContext.jsx';
import GoBack from '../../public/src/common/GoBack.jsx'

const ManageEvents = () => {
    const navigate = useNavigate();
    const { allEvents, eventsError, fetchEvents } = use(DataContext);
    const [deleteMessage, setDeleteMessage] = useState('');

    const handleGoToStaffHomePage = () => {
        navigate('/staff');
    };

    const handleGotToAddEventForm = () => {
        navigate('/addEvent');
    }


    const deleteEvent = async id => {
    let message = '';
    setDeleteMessage('');

    try {
        const response = await fetch(
            `http://localhost:8080/api/events/delete/${id}`,
            { method: 'DELETE' }
        );

        if (!response.ok) {
            throw new Error(`Delete failed with status ${response.status}`);
        } else {
            message = 'Event deleted successfully.';
        }
        } catch (error) {
            console.error(error.message);
            message = 'Could not delete the event. Please try again.';
        } finally {
            await fetchEvents();
            setDeleteMessage(message);
        }
    };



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
            {deleteMessage && <p role="status">{deleteMessage}</p>}
            {eventsError && <p>Could not load events.</p>}
            <section>
                <table className="staff-table">
                    <thead>
                        <th>Title</th>
                        <th>Date</th>
                        <th>Time</th>
                        <th>Price</th>
                        <th>Capacity</th>
                        <th>Category</th>
                        <th>Actions</th>
                    </thead>
                    <tbody>
                        {allEvents.map((events) => (
                            <tr key={events.id}>
                                <td>{events.title}</td>
                                <td>{events.date}</td>
                                <td>{events.time}</td>
                                <td>{events.price}</td>
                                <td>{events.capacity}</td>
                                <td>{events.category}</td>
                                <td>
                                    <button type="button" onClick={() => deleteEvent(events.id)}>
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </section>
        </main>
    );
};

export default ManageEvents;