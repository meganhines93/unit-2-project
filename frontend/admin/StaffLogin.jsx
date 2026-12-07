import { useNavigate } from 'react-router';
import { useState } from 'react-router';
import InputErrorMessage from '../public/src/forms/input/InputErrorMessage';
import Button from '../public/src/forms/input/Button';
import FormItem from '../public/src/forms/input/FormItem';
import Input from '../public/src/forms/input/Input';

const initialData = {
    emailAddress: '',
    password: '',
}

const StaffLogin = () => {
    const [data, setData] = useState({...initialData});
    const [hasErrors, setHasErrors] = useState(false);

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

const handleSubmit = domEvent => {
    domEvent.preventDefault();
    setHasErrors(!isValid());
};

return (
    <main className="staff-login-page">
        <h1>Staff Login</h1>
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

            <Button id="staff-login" type="submit" label="Sign In"/>
        </form>
    </main>
)
}
