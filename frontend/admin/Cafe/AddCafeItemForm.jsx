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
    category: '',
    description: '',
    price: '',
    imageURL: '',
    available: '',
};

const errorMessages = {
    nameRequired: 'Name is required.',
    categoryRequired: 'Category is required',
    descriptionRequired: 'Description is required.',
    priceRequired: 'Price is required.',
    imageURLRequired: 'Image is required',
    availableRequired: 'Available is required.',
};

const StaffCafeItemForm = ({ onCafeItemAdded }) => {
    const [data, setData] = useState({ ...initialData });
    const [submitError, setSubmitError] = useState('');
    const [hasErrors, setHasErrors] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const navigate = useNavigate();
    const { fetchMenuItems } = use(DataContext);
    
    const isValid = () => {
        return (
            data.name.trim() !== '' &&
            data.category !== '' &&
            data.description !== '' &&
            data.price !== '' &&
            data.imageURL !== '' &&
            data.available !== ''
        );
    };

    const handleDataChange = (domEvent) => {
        const { id, value } = domEvent.target;

        setData((prevData) => ({
            ...prevData,
            [id]: value,
        }));
    };

    const saveNewCafeItem = async (cafeItemData) => {
        try {
            const response = await fetch('http://localhost:8080/api/menuitems/add', {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify(cafeItemData),
            });

            if (!response.ok) {
                throw new Error(`Could not submit your new cafe menu item (${response.status}).`);
            } 
            await fetchMenuItems();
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

        const cafeItemData = {
            name: data.name,
            category: data.category,
            description: data.description,
            price: data.price,
            imageURL: data.imageURL,
            available: data.available === '1',
        };

        saveNewCafeItem(cafeItemData);
    }

    const handleGoToManageCafe = () => {
        navigate('/ManageCafe');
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
                    text="Return Manage Cafe"
                    handleClick={handleGoToManageCafe}
                />
            <div className="cafe-form-content">
                <h1>Add Cafe Menu Item</h1>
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

                <FormItem classes="category-item">
                    <label htmlFor="category">Category</label>
                    <p></p>
                    <Input 
                        id="category"
                        type="text"
                        value={data.category}
                        handleChange={handleDataChange}
                    />
                    <InputErrorMessage
                        hasError={hasErrors && data.category === ''}
                        msg={errorMessages['categoryRequired']}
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

                <FormItem classes="price-item">
                    <label htmlFor="price">Price</label>
                    <p></p>
                    <Input 
                        id="price"
                        type="text"
                        value={data.price}
                        handleChange={handleDataChange}
                    />
                    <InputErrorMessage
                        hasError={hasErrors && data.price === ''}
                        msg={errorMessages['priceRequired']}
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
                    <InputErrorMessage
                        hasError={hasErrors && data.available === ''}
                        msg={errorMessages['availableRequired']}
                    />
                </FormItem>
            
                </section>
               

                {submitError && <p role="alert">{submitError}</p>}
                {showSuccess && <p role="status">Cafe Menu Item added Successfully!</p>}

                <Button
                    id={`submit-cafe-request`}
                    type="submit"
                    label="Submit New Cafe Item"
                    classes="submit-cafe-button"
                />
            </form>
        </>
    );
}

export default StaffCafeItemForm;