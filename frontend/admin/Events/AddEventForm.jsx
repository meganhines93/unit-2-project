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
    title: '',
    description:'',
    date: '',
    time: '',
    category: '',
    capacity: '',
    price: '',
    imageURL: ''
};

const errorMessages = {
    titleRequired: 'Title is required.',
    descriptionRequired: 'Description is required',
    dateRequired: 'Date is required.',
    timeRequired: 'Time is required.',
    categoryRequired: 'Category is Required.',
    capacityRequired: 'Enter a whole number of at least 1.',
    priceRequired: 'Price is required',
    imageURLRequired: 'Image is required.',
};

const StaffEventForm = ({ onEventAdded }) => {
    const [data, setData] = useState({ ...initialData });
    const [submitError, setSubmitError] = useState('');
    const [hasErrors, setHasErrors] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const navigate = useNavigate();
    const { fetchEvents } = use(DataContext);

    const isValid = () => {
        return (
            data.title.trim() !== '' &&
            data.description.trim() !== '' &&
            data.date !== '' &&
            data.time !== '' &&
            data.category.trim() !== '' &&
            Number(data.capacity) >= 1 &&
            data.price.trim() !== '' &&
            data.imageURL.trim() !== ''
        );
    };

    const handleDataChange = (domEvent) => {
        const { id, value } = domEvent.target;

        setData((prevData) => ({
            ...prevData,
            [id]: value,
        }));
    };

    const saveNewEvent = async (eventData) => {
        try {
            const response = await fetch('http://localhost:8080/api/events/add', {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify(eventData),
            });

            if (!response.ok) {
                throw new Error('Could not submit your event (${response.status}).');
            } 
            await fetchEvents();
            setData({...initialData});
            setShowSuccess(true);

            if (onEventAdded) {
                onEventAdded();
            }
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

        const eventData = {
            title: data.title,
            description: data.description,
            date: data.date,
            time : data.time,
            category: data.category,
            capacity: Number(data.capacity),
            price: data.price,
            imageURL: data.imageURL,
            about_your_home: data.aboutYourHome,
        };

        saveNewEvent(eventData);
    }

    const handleGoToManageEvents = () => {
        navigate('/ManageEvents');
    };

    return (
        <>
        <GoBack
                    text="Return Manage Events"
                    handleClick={handleGoToManageEvents}
                />
            <div className="event-form-content">
                <h1>Add Event</h1>
            </div>

            <form className="adoption-form-grid" onSubmit={handleSubmit}>
                <section className='personal-information-section'>
                <FormItem classes="title-item">
                    <label htmlFor="title">Title</label>
                    <p></p>
                    <Input 
                        id="title"
                        type="text"
                        value={data.title}
                        handleChange={handleDataChange}
                    />
                    <InputErrorMessage
                        hasError={hasErrors && data.title === ''}
                        msg={errorMessages['titleRequired']}
                    />
                </FormItem>

                <Spacer marginY="20px" />

                <FormItem classes="description-item">
                    <label htmlFor="description">Description</label>
                    <p></p>
                    <Input 
                        id="description"
                        type="text"
                        value={data.description}
                        handleChange={handleDataChange}
                    />
                    <InputErrorMessage
                        hasError={hasErrors && data.description === ''}
                        msg={errorMessages['descriptionRequired']}
                    />
                </FormItem>

                <Spacer marginY="20px" />

                <FormItem classes="date-item">
                    <label htmlFor="date">Date</label>
                    <p></p>
                    <Input 
                        id="date"
                        type="date"
                        value={data.date}
                        handleChange={handleDataChange}
                    />
                    <InputErrorMessage
                        hasError={hasErrors && data.date === ''}
                        msg={errorMessages['dateRequired']}
                    />
                </FormItem>

                <Spacer marginY="20px" />

                <FormItem classes="time-item">
                    <label htmlFor="time">Time</label>
                    <p></p>
                    <Input 
                        id="time"
                        type="time"
                        value={data.time}
                        handleChange={handleDataChange}
                    />
                    <InputErrorMessage
                        hasError={hasErrors && data.time === ''}
                        msg={errorMessages['timeRequired']}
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

                <FormItem classes="capacity-item">
                    <label htmlFor="capacity">Capacity</label>
                    <p></p>
                    <Input 
                        id="capacity"
                        type="number"
                        value={data.capacity}
                        handleChange={handleDataChange}
                    />
                    <InputErrorMessage
                        hasError={hasErrors && data.capacity === ''}
                        msg={errorMessages['capacityRequired']}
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
                </section>
               

                {submitError && <p role="alert">{submitError}</p>}
                {showSuccess && <p role="status">Event added Successfully!</p>}

                <Button
                    id={`submit-adoption-request`}
                    type="submit"
                    label="Submit Application"
                    classes="submit-adotpion-button"
                />
            </form>
        </>
    );
}

export default StaffEventForm;