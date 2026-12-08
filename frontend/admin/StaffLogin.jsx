import { useState } from 'react';
import { useNavigate } from 'react-router';
import InputErrorMessage from '../public/src/forms/input/InputErrorMessage';
import Button from '../public/src/forms/input/Button';
import FormItem from '../public/src/forms/input/FormItem';
import Input from '../public/src/forms/input/Input';

const initialData = {
    emailAddress: '',
    password: '',
}

const StaffLogin = ({enterStaffView}) => {
    const [data, setData] = useState({...initialData});
    const [hasErrors, setHasErrors] = useState(false);
    const [submitError, setSubmitError] = useState('');

    const isValid = () => {
        return data.emailAddress.trim() !== '' && data.password !== '';
    };

const handleDataChange = domEvent => {
    const {id, value} = domEvent.target;
    setData(prevData => ({
        ...prevData,
        [id]: value,
    }));
};

const navigate = useNavigate();

const handleSubmit = domEvent => {
    domEvent.preventDefault();
    setSubmitError('');

    if(!isValid()) {
        setHasErrors(true);
        return;
    }

    setHasErrors(false);

    if (
        data.emailAddress.trim().toLowerCase () !== 'staff@dailypurr.com' || data.password !== 'DailyPurr'
    ) {
        setSubmitError('Email or password is incorrect.');
        return;
    }

    enterStaffView();
    setData({...initialData});
    navigate('/staff');
};


return (
    <main className="staff-login-page">
        <h2>Staff Login</h2>
        <form className="staff-login-form" onSubmit={handleSubmit}>
            <FormItem classes="email-address-item">
                <label htmlFor="emailAddress">Email Address</label>
                <Input
                    id="emailAddress"
                    type="email"
                    value={data.emailAddress}
                    handleChange={handleDataChange}
                />
                <InputErrorMessage
                    hasError={hasErrors && data.emailAddress.trim() === ''}
                    msg="Email is required."
                />
            </FormItem>
            <FormItem classes="password-item">
                <label htmlFor="password">Password</label>
                <Input
                    id="password"
                    type="password"
                    value={data.password}
                    handleChange={handleDataChange}
                />
                <InputErrorMessage
                    hasError={hasErrors && data.password.trim() === ''}
                    msg="Password is required."
                />
            </FormItem>

            {submitError && <p role="alert">{submitError}</p>}
            <Button id="staff-login" type="submit" label="Sign In"/>
        </form>
    </main>
)
}

export default StaffLogin;
