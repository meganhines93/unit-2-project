import { use, useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { DataContext } from '../public/src/context/DataContext.jsx';
import GoBack from '../public/src/common/GoBack.jsx'

const VolunteerApplications = () => {
    const navigate = useNavigate();
    const { allVolunteers, setAllVolunteers } = use(DataContext);

    const handleGoToStaffHomePage = () => {
        navigate('/staff');
    };


    return (
    
        <main className="staff-page">
            <GoBack
                    text="Return Staff Home"
                    handleClick={handleGoToStaffHomePage}
                />
            <h1 className="volunteer-application-header">Volunteer Applications</h1>
            <div className="volunteer-application-subtitle">
            <p>Review volunteer applications.</p>
            </div>
            <section>
                <table className="staff-table">
                    <thead>
                        <th>First Name</th>
                        <th>Last Name</th>
                        <th>Email</th>
                        <th>Phone Number</th>
                        <th>Street Address</th>
                        <th>City</th>
                        <th>State</th>
                        <th>Zip Code</th>
                        <th>Days Available</th>
                        <th>Times Available</th>
                        <th>Experience</th>
                        <th>Additional Information</th>
                    </thead>
                    <tbody>
                        {allVolunteers.map((volunteers) => (
                            <tr key={volunteers.id}>
                                <td>{volunteers.first_name}</td>
                                <td>{volunteers.last_name}</td>
                                <td>{volunteers.email}</td>
                                <td>{volunteers.phone_number}</td>
                                <td>{volunteers.street_address}</td>
                                <td>{volunteers.city}</td>
                                <td>{volunteers.state}</td>
                                <td>{volunteers.zip_code}</td>
                                <td>{volunteers.days_available}</td>
                                <td>{volunteers.time_available}</td>
                                <td>{volunteers.experience}</td>
                                <td>{volunteers.additional_information}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </section>
        </main>
    );
};

export default VolunteerApplications;