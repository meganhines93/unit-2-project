import { use, useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { DataContext } from '../../public/src/context/DataContext.jsx';
import GoBack from '../../public/src/common/GoBack.jsx'

const ManageCafe = () => {
    const navigate = useNavigate();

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
        </main>
    );
};

export default ManageCafe;