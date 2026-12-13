import { use } from "react";
import { useNavigate } from "react-router";
import { DataContext } from '../public/src/context/DataContext.jsx';
import GoBack from '../public/src/common/GoBack.jsx'

const AdoptionApplications = () => {
    const navigate = useNavigate();
    const { allAdoptions, setAllAdoptions } = use(DataContext);

    const handleGoToStaffHomePage = () => {
        navigate('/staff');
    };


    return (
    
        <main className="staff-page">
            <GoBack
                    text="Return Staff Home"
                    handleClick={handleGoToStaffHomePage}
                />
            <h1 className="staff-page-header">Adoption Applications</h1>
            <div className="staff-page-subtitle">
            <p>Review, update, and take action on applications.</p>
            </div>
            <section>
                <table className="staff-table">
                    <thead>
                        <th>First Name</th>
                        <th>Last Name</th>
                        <th>Email</th>
                        <th>Phone Number</th>
                        <th>Cat</th>
                        <th>Status</th>
                    </thead>
                    <tbody>
                        {allAdoptions.map((adoptions) => (
                            <tr key={adoptions.id}>
                                <td>{adoptions.first_name}</td>
                                <td>{adoptions.last_name}</td>
                                <td>{adoptions.email}</td>
                                <td>{adoptions.phone_number}</td>
                                <td>{adoptions.cat_id?.name}</td>
                                <td>{adoptions.status}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </section>
        </main>
    );
};

export default AdoptionApplications;