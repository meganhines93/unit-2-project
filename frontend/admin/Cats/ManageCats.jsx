import { use, useContent } from 'react';
import { useNavigate } from "react-router";
import CatCard from '../../public/src/components/pages/Cards/CatCard.jsx';
import Button from '../../public/src/forms/input/Button.jsx';
import { DataContext } from '../../public/src/context/DataContext.jsx';
import GoBack from '../../public/src/common/GoBack.jsx'

const ManageCats = () => {
    const navigate = useNavigate();
    const { allCats, catsError } = use(DataContext);

    const handleGoToStaffHomePage = () => {
        navigate('/staff');
    };

    const handleGotToAddCatForm = () => {
        navigate('/addCat');
    }


    return (
    
        <main className="manage-cats-page">
            <GoBack
                    text="Return Staff Home"
                    handleClick={handleGoToStaffHomePage}
                />
            <h1 className="meet-the-cats-header">Manage Cats</h1>
            <div className="meet-the-cats-subtitle">
            <p>Update cat profiles and control which cats appear on the public site.</p>
            </div>
            <section>
                <button onClick={handleGotToAddCatForm}>
                    <h3>Add New Cat</h3>
                </button>
            </section>
            <section>
                <table className="staff-table">
                    <thead>
                            <th>Name</th>
                            <th>Breed</th>
                            <th>Age</th>
                            <th>Availability</th>
                    </thead>
                    <tbody>
                        {allCats.map((cat) => (
                            <tr key={cat.id}>
                                <td>{cat.name}</td>
                                <td>{cat.breed}</td>
                                <td>{cat.age}</td>
                                <td>{cat.available ? 'Yes' : 'No'}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </section>
        </main>
    );
};

export default ManageCats;