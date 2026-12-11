import { use, useState } from "react";
import InputErrorMessage from "../../public/src/forms/input/InputErrorMessage";
import Button from "../../public/src/forms/input/Button";
import Spacer from "../../public/src/common/Spacer";
import FormItem from "../../public/src/forms/input/FormItem";
import Input from "../../public/src/forms/input/Input";
import { DataContext } from "../../public/src/context/DataContext.jsx";
import GoBack from '../../public/src/common/GoBack.jsx';
import { useNavigate } from "react-router";


const initialData = {
    name: '',
    age: '',
    color: '',
    breed: '',
    personality: '',
    good_with: [],
    description: '',
    imageURL: '',
    available: '',
    gender: '',
    adoption_fee: '',
    adoption_info: '',
};

const errorMessages = {
    nameRequired: 'Name is required.',
    ageRequired: 'Age is required',
    colorRequired: 'Color is required.',
    breedRequired: 'Breed is required.',
    personalityRequired: 'Personality is Required.',
    good_withRequired: 'Good With is required',
    descriptionRequired: 'Description is required',
    imageURLRequired: 'Image is required',
    availableRequired: 'Available is required.',
    genderRequired: 'Gender is required.',
    adoption_feeRequired: 'Adoption Fee is required',
    adoption_infoRequired: 'Adoption Info is required.',
};

const StaffCatForm = ({ onCatAdded }) => {
    const [data, setData] = useState({ ...initialData });
    const [submitError, setSubmitError] = useState('');
    const [hasErrors, setHasErrors] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const navigate = useNavigate();
    const { fetchCats } = use(DataContext);
    
    const isValid = () => {
        return (
            data.name.trim() !== '' &&
            data.age.trim() !== '' &&
            data.breed !== '' &&
            data.personality !== '' &&
            data.good_with.length > 0 &&
            data.description !== '' &&
            data.imageURL !== '' &&
            data.available.trim() !== '' &&
            data.adoption_fee !== '' &&
            data.adoption_info !== ''
        );
    };

    const handleDataChange = (domEvent) => {
        const { id, value } = domEvent.target;

        setData((prevData) => ({
            ...prevData,
            [id]: value,
        }));
    };

    const saveNewCat = async (catData) => {
        try {
            const response = await fetch('http://localhost:8080/api/cats/add', {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify(catData),
            });

            if (!response.ok) {
                throw new Error(`Could not submit your new cat (${response.status}).`);
            } 
            await fetchCats();
            setData({...initialData});
            setShowSuccess(true);
        } catch (error) {
        setSubmitError(error.message);
    }
};

    const handleSubmit = domEvent => {
        domEvent.preventDefault();
        setSubmitError('');

        if (!isValid()) {
            setHasErrors(true);
            return;
        }

        setHasErrors(false);

        const catData = {
            name: data.name,
            age: Number(data.age),
            color: data.color,
            breed : data.breed,
            personality: data.personality.split(',').map(item => item.trim()),
            good_with: data.good_with,
            description: data.description,
            imageURL: data.imageURL,
            available: data.available === '1',
            gender: data.gender,
            adoption_fee: Number(data.adoption_fee),
            adoption_info: data.adoption_info,
        };

        saveNewCat(catData);
    }

    const handleGoToManageCats = () => {
        navigate('/ManageCats');
    };

    const handleGoodWithChange = (domEvent) => {
        const { id, value, type, checked } = domEvent.target;
         if (type === "checkbox") {
            if (checked) {
                setData((prevData) => ({
                    ...prevData,
                    good_with: [...prevData.good_with, value],
                }));
            } else {
                setData((prevData) => ({
                    ...prevData,
                    good_with: prevData.good_with.filter(
                        (option) => option !== value
                    ),
                }));
            }
        } else {
            setData((prevData) => ({
                ...prevData,
                [id]: value,
            }));
        }
    };

    return (
        <>
        <GoBack
                    text="Return Manage Cats"
                    handleClick={handleGoToManageCats}
                />
            <div className="cat-form-content">
                <h1>Add Cat</h1>
            </div>

            <form className="cat-form-grid" onSubmit={handleSubmit}>
                <section className='personal-information-section'>
                <FormItem classes="name-item">
                    <label htmlFor="name">Name</label>
                    <p></p>
                    <Input 
                        id="name"
                        type="text"
                        value={data.name}
                        handleChange={handleDataChange}
                    />
                    <InputErrorMessage
                        hasError={hasErrors && data.name === ''}
                        msg={errorMessages['nameRequired']}
                    />
                </FormItem>

                <Spacer marginY="20px" />

                <FormItem classes="age-item">
                    <label htmlFor="age">Age</label>
                    <p></p>
                    <Input 
                        id="age"
                        type="number"
                        value={data.age}
                        handleChange={handleDataChange}
                    />
                    <InputErrorMessage
                        hasError={hasErrors && data.age === ''}
                        msg={errorMessages['ageRequired']}
                    />
                </FormItem>

                <Spacer marginY="20px" />

                <FormItem classes="color-item">
                    <label htmlFor="color">Color</label>
                    <p></p>
                    <Input 
                        id="color"
                        type="text"
                        value={data.color}
                        handleChange={handleDataChange}
                    />
                    <InputErrorMessage
                        hasError={hasErrors && data.color === ''}
                        msg={errorMessages['colorRequired']}
                    />
                </FormItem>

                <Spacer marginY="20px" />

                <FormItem classes="breed-item">
                    <label htmlFor="breed">Breed</label>
                    <p></p>
                    <Input 
                        id="breed"
                        type="text"
                        value={data.breed}
                        handleChange={handleDataChange}
                    />
                    <InputErrorMessage
                        hasError={hasErrors && data.breed === ''}
                        msg={errorMessages['breedRequired']}
                    />
                </FormItem>

                <Spacer marginY="20px" />

                <FormItem classes="personality-item">
                    <label htmlFor="personality">Personality</label>
                    <p></p>
                    <Input 
                        id="personality"
                        type="text"
                        value={data.personality}
                        handleChange={handleDataChange}
                    />
                    <InputErrorMessage
                        hasError={hasErrors && data.personality === ''}
                        msg={errorMessages['personalityRequired']}
                    />
                </FormItem>

                <Spacer marginY="20px" />

                <FormItem classes="good_with-item">
                    <p>Good With</p>

                    <Input
                        id="children"
                        name="good_with"
                        label="Children"
                        type="checkbox"
                        value="Children"
                        checked={data.good_with.includes("Children")}
                        handleChange={handleGoodWithChange}
                    />

                    <Input
                        id="dogs"
                        name="good_with"
                        label="Dogs"
                        type="checkbox"
                        value="Dogs"
                        checked={data.good_with.includes("Dogs")}
                        handleChange={handleGoodWithChange}
                    />

                    <Input
                        id="cats"
                        name="good_with"
                        label="Cats"
                        type="checkbox"
                        value="Cats"
                        checked={data.good_with.includes("Cats")}
                        handleChange={handleGoodWithChange}
                    />

            
                    <InputErrorMessage
                        hasError={hasErrors && data.good_with.length === 0}
                        msg={errorMessages['good_withRequired']}
                    />
                </FormItem>

                <Spacer marginY="20px" />

                <FormItem classes="description-item">
                    <label htmlFor="description">Description</label>
                    <p></p>
                    <textarea
                        id="description"
                        value={data.description}
                        onChange={handleDataChange}
                        rows="5"
                    />
                    <InputErrorMessage
                        hasError={hasErrors && data.description === ''}
                        msg={errorMessages['descriptionRequired']}
                    />
                </FormItem>

                <Spacer marginY="20px" />

                <FormItem classes="imageURL-item">
                    <label htmlFor="imageURL">Image</label>
                    <p></p>
                    <Input 
                        id="imageURL"
                        type="text"
                        value={data.imageURL}
                        handleChange={handleDataChange}
                    />
                    <InputErrorMessage
                        hasError={hasErrors && data.imageURL === ''}
                        msg={errorMessages['imageURLRequired']}
                    />
                </FormItem>

                <Spacer marginY="20px" />

                <FormItem classes="available-item">
                    <label htmlFor="available">Available</label>
                    <p></p>
                    <select 
                        id="available"
                        value={data.available}
                        onChange={handleDataChange}
                    >
                        <option value="">Select an option</option>
                        <option value="1">Yes</option>
                        <option value="0">No</option>
                    </select>
                </FormItem>

                <Spacer marginY="20px" />

                <FormItem classes="gender-item">
                    <label htmlFor="gender">Gender</label>
                    <p></p>
                    <Input 
                        id="gender"
                        type="text"
                        value={data.gender}
                        handleChange={handleDataChange}
                    />
                    <InputErrorMessage
                        hasError={hasErrors && data.gender === ''}
                        msg={errorMessages['genderRequired']}
                    />
                </FormItem>

                <Spacer marginY="20px" />

                <FormItem classes="adoption_fee-item">
                    <label htmlFor="adoption_fee">Adoption Fee</label>
                    <p></p>
                    <Input 
                        id="adoption_fee"
                        type="text"
                        value={data.adoption_fee}
                        handleChange={handleDataChange}
                    />
                    <InputErrorMessage
                        hasError={hasErrors && data.adoption_fee === ''}
                        msg={errorMessages['adoption_feeRequired']}
                    />
                </FormItem>

                <Spacer marginY="20px" />

                <FormItem classes="adoption_info-item">
                    <label htmlFor="adoption_info">Adoption Info</label>
                    <p></p>
                    <Input 
                        id="adoption_info"
                        type="text"
                        value={data.adoption_info}
                        handleChange={handleDataChange}
                    />
                    <InputErrorMessage
                        hasError={hasErrors && data.adoption_info === ''}
                        msg={errorMessages['adoption_infoRequired']}
                    />
                </FormItem>
                </section>
               

                {submitError && <p role="alert">{submitError}</p>}
                {showSuccess && <p role="status">Cat added Successfully!</p>}

                <Button
                    id={`submit-cat-request`}
                    type="submit"
                    label="Submit New Cat"
                    classes="submit-cat-button"
                />
            </form>
        </>
    );
}

export default StaffCatForm;