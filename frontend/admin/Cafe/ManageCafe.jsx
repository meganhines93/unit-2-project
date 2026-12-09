import { use, useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { DataContext } from '../../public/src/context/DataContext.jsx';
import GoBack from '../../public/src/common/GoBack.jsx'

const ManageCafe = () => {
    const navigate = useNavigate();
    const { allMenuItems, menuitemsError } = use(DataContext);

    const handleGoToStaffHomePage = () => {
        navigate('/staff');
    };

    const handleGotToAddCafeItemForm = () => {
        navigate('/addCafeItem');
    }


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

            <section>
                <table>
                    <thread>
                        <th>Name</th>
                        <th>Category</th>
                        <th>Description</th>
                        <th>Price</th>
                        <th>Available</th>
                    </thread>
                    <tbody>
                        {allMenuItems.map((menuitems) => (
                            <tr key={menuitems.id}>
                                <td>{menuitems.name}</td>
                                <td>{menuitems.category}</td>
                                <td>{menuitems.description}</td>
                                <td>{menuitems.price}</td>
                                <td>{menuitems.available ? 'Yes' : 'No'}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </section>
        </main>
    );
};

export default ManageCafe;