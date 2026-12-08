import { useState } from "react";

const Footer = ( {children} ) => {
    const [email, setEmail] = useState('');
    const [showSuccess, setShowSuccess] = useState(false);

    const handleSubmit = (event) => {
        event.preventDefault();

        setEmail('');
        setShowSuccess(true);

        setTimeout(() => {
            setShowSuccess(false);
        }, 3000)
    };

    return(
        <footer className='footer'>
            <section className='hours-of-operation'>
                <h3>Hours of Operation</h3>
                <p>Tuesday-Sunday:    10 AM - 3 PM</p>
                <p>Monday:     CLOSED</p>
            </section>

            <section className='store-address'>
                <h3>Store Address</h3>
                <p>123 Cat Avenue</p>
                <p>St.Louis, MO 63123</p>
            </section>

            <section className='footer-staff-login'>
                {children}
            </section>
        </footer>
    );
}

export default Footer;