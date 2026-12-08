import { use, useState, useEffect } from "react";
import { useNavigate } from "react-router";
import CatCard from '../public/src/components/pages/Cards/CatCard.jsx';
import Button from '../public/src/forms/input/Button.jsx';
import { DataContext } from '../public/src/context/DataContext.jsx';
import GoBack from '../public/src/common/GoBack.jsx'

const ManageCats = () => {
    const navigate = useNavigate();
    const { allCats, catsError } = use(DataContext);

    const handleGoToStaffHomePage = () => {
        navigate('/staff');
    };

    if (catsError) {
        return (
            <div>
                <p>{catsError}</p>
                <button onClick={handleGoToStaffHomePage}>
                    Return Staff Home
                </button>
            </div>
        );
    }

    if (allCats === null){
        return<p>Loading cats...</p>
    } 
    const availableCats = allCats.filter(cat => cat.available)

    const catsJSX = availableCats.map(cat => {
        return (
            <li className="cat-card-item" key={cat.id}>
                <CatCard cat={cat} />
            </li>
        );
    });

    <GoBack
                    text="Return Staff Home"
                    handleClick={handleGoToStaffHomePage}
                />

    return (
    
        <main className="meet-the-cats-page">
            <h1 className="meet-the-cats-header">Manage Cats</h1>
            <div className="meet-the-cats-subtitle">
            <p>Update cat profiles and control which cats appear on the public site.</p>
            </div>
            <section>
            </section>
        </main>
    );
};

export default ManageCats;