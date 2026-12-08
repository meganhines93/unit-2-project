import { useState } from "react";
import Button from '../public/src/forms/input/Button';
import { useNavigate } from "react-router";

 
const StaffHomePage = () => {
    const navigate = useNavigate();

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
        </main>
    );
}

export default StaffHomePage;