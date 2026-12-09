import { useNavigate, useParams } from "react-router";
import Spacer from '../../common/Spacer.jsx';
import Button from '../../forms/input/Button.jsx';
import GoBack from '../../common/GoBack.jsx';
import ErrorPage from './ErrorPage.jsx';
import { use } from "react";
import { DataContext } from "../../context/DataContext.jsx";


const CatDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { allCats, catsError } = use(DataContext);

    const handleGoToMeetTheCats = () => {
        navigate('/cats');
    };

    const handleGoToHomePage = () => {
        navigate('/');
    };

   if (catsError) {
        return (
            <ErrorPage>
                <p>{catsError}</p>

                <Spacer marginY="20px" />

                <GoBack
                    text="Return Home"
                    handleClick={handleGoToHomePage}
                />
            </ErrorPage>
        );
    }

    if (allCats === null) {
        return <p>Loading cat details...</p>;
    }

    const cat = allCats.find((cat) => String(cat.id) === id);

    if (!cat) {
        return (
            <ErrorPage>
                <p>Sorry, that cat does not exist!</p>

                <Spacer marginY="20px" />

                <div className="view-all-cats-button-container">
                    <Button
                        type="button"
                        label="View All Cats"
                        handleClick={handleGoToMeetTheCats}
                    />
                </div>
            </ErrorPage>
        );
    }

    return (
        <main className="cat-details-section">

            <img
                className="cat-details-image"
                src={cat.imageURL}
                alt={`Image of ${cat.name}`}
            />

            <div className="cat-details-content">
            <div className="view-all-cats-button-container">
                <Button
                    type="button"
                    label="View All Cats"
                    handleClick={handleGoToMeetTheCats}
                />
            </div>
                <h1 className="cat-name-header">
                    {cat.name}
                </h1>

                <p>
                    Age: {cat.age} | Gender: {cat.gender}
                </p>

                <h2>
                    ABOUT {cat.name}
                </h2>

                <p>
                    {cat.description}
                </p>

                <h2>
                    PERSONALITY
                </h2>

                <div className="personality-container">
                    {cat.personality.map((trait) => (
                        <span className="personality-bubble" key={trait}>
                            {trait}
                        </span>
                    ))}
                </div>

                <h2>
                    GOOD WITH
                </h2>

                <div className="goodWith-container">
                    {cat.good_with.map((goodWith) => (
                        <span className="goodWith-bubble" key={goodWith}>
                            {goodWith}
                        </span>
                    ))}
                </div>

                <h2>
                    ADOPTION INFO
                </h2>

                <p> {cat.adoption_info} </p>

                <p>
                    Adoption Fee: ${cat.adoption_fee}
                </p>

            </div>

        </main>
    );
};

export default CatDetails;