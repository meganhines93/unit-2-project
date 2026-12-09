import { use, useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { DataContext } from '../../public/src/context/DataContext.jsx';
import GoBack from '../../public/src/common/GoBack.jsx'

const ManageCafe = () => {
    const navigate = useNavigate();
    const { allMenuItems, menuitemsError, fetchMenuItems } = use(DataContext);
    const [deleteMessage, setDeleteMessage] = useState('');
    const [updateMessage, setUpdateMessage] = useState('');

    const handleGoToStaffHomePage = () => {
        navigate('/staff');
    };

    const handleGotToAddCafeItemForm = () => {
        navigate('/addCafeItem');
    }

    const deleteMenuItem = async (id) => {
    let message = '';
    setDeleteMessage('');

    try {
        const response = await fetch(
            `http://localhost:8080/api/menuItems/delete/${id}`,
            { method: 'DELETE' }
        );

        if (!response.ok) {
            throw new Error(`Delete failed with status ${response.status}`);
        } else {
            message = 'Menu item deleted successfully.';
        }
        } catch (error) {
            console.error(error.message);
            message = 'Could not delete the menu item. Please try again.';
        } finally {
            setDeleteMessage(message);
        }
    };

    const updateMenuItem = async (id) => {
    let message = '';
    updateDeleteMessage('');

    try {
        const response = await fetch(
            `http://localhost:8080/api/menuItems/update/${id}`,
            { method: 'UPDATE' }
        );

        if (!response.ok) {
            throw new Error(`Update failed with status ${response.status}`);
        } else {
            message = 'Menu item updated successfully.';
        }
        } catch (error) {
            console.error(error.message);
            message = 'Could not update the menu item. Please try again.';
        } finally {
            setDeleteMessage(message);
        }
    };



    return (
    
        <main className="staff-page">
            <GoBack
                    text="Return Staff Home"
                    handleClick={handleGoToStaffHomePage}
                />
            <h1 className="volunteer-application-header">Manage Cafe</h1>
            <div className="volunteer-application-subtitle">
            <p>View and manage upcoming cafe event reservations.</p>
            </div>
            <section>
                <button onClick={handleGotToAddCafeItemForm}>
                            <h3>Add New Cafe Item</h3>
                        </button>
            </section>
            {deleteMessage && <p role="status">{deleteMessage}</p>}
            {menuitemsError && <p>Could not load menu items.</p>}
            <section>
                <table className="staff-table">
                    <thead>
                        <th>Name</th>
                        <th>Category</th>
                        <th>Description</th>
                        <th>Price</th>
                        <th>Available</th>
                        <th>Action</th>
                    </thead>
                    <tbody>
                        {allMenuItems.map((menuitems) => (
                            <tr key={menuitems.id}>
                                <td>{menuitems.name}</td>
                                <td>{menuitems.category}</td>
                                <td>{menuitems.description}</td>
                                <td>{menuitems.price}</td>
                                <td>{menuitems.available ? 'Yes' : 'No'}</td>
                                <td>
                                    <button type="button" onClick={() => editMenuItem(menuitems.id)}>
                                        Edit
                                    </button>
                                    <button type="button" onClick={() => deleteMenuItem(menuitems.id)}>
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

export default ManageCafe;