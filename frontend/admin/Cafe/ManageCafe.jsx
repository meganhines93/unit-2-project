import { use, useState } from "react";
import { useNavigate } from "react-router";
import { DataContext } from '../../public/src/context/DataContext.jsx';
import GoBack from '../../public/src/common/GoBack.jsx'
import EditCafeItemForm from "./EditCafeItemForm.jsx";

const ManageCafe = () => {
    const navigate = useNavigate();
    const { allMenuItems, menuItemsError, fetchMenuItems } = use(DataContext);
    const [deleteMessage, setDeleteMessage] = useState('');
    const [editingMenuItem, setEditingMenuItem] = useState(null);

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
            `http://localhost:8080/api/menuitems/delete/${id}`,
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
            await fetchMenuItems();
            setDeleteMessage(message);
        }
    };

    return (
    
        <main className="staff-page">
            <GoBack
                    text="Return Staff Home"
                    handleClick={handleGoToStaffHomePage}
                />
            <h1 className="staff-page-header">Manage Cafe</h1>
            <div className="staff-page-subtitle">
            <p>View and manage upcoming cafe event reservations.</p>
            </div>
            <section>
                <button onClick={handleGotToAddCafeItemForm}>
                            <h3>Add New Cafe Item</h3>
                        </button>
            </section>
            {deleteMessage && <p role="status">{deleteMessage}</p>}
            {menuItemsError && <p>{menuItemsError}</p>}
            <section>
                {editingMenuItem && (
                    <EditCafeItemForm
                    key ={editingMenuItem.id}
                    menuItem={editingMenuItem}
                    onCancel={() => setEditingMenuItem(null)}
                    onSave={() => {
                        setEditingMenuItem(null);
                        fetchMenuItems();
                    }}
                    />
                )}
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
                                <td>{menuitems.available === '1' || menuitems.available === 'true' ? 'Yes' : 'No'}</td>
                                <td>
                                    <button type="button" onClick={() => setEditingMenuItem(menuitems)}>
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