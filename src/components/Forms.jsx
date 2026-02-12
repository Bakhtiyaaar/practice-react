import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Input from "./Input";

const RegisterForm = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: "",
        phone: "",
        location: "",
        age: ""
    });

    const [isValid, setIsValid] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    useEffect(() => {
        const isNameValid = formData.username.length >= 3;
        const isEmailValid = formData.email.includes("@");
        const isPassValid = formData.password.length >= 6;

        setIsValid(isNameValid && isEmailValid && isPassValid);
    }, [formData]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        
        console.log("Данные записаны - ", formData);
        setIsSubmitted(true);

        setTimeout(() => {
            navigate("/");
        }, 2000);
    };

    return (
        <form onSubmit={handleSubmit}>
            <h2>Регистрация</h2>

            <Input 
                label="Имя: " 
                name='username' 
                type="text" 
                value={formData.username} 
                onChange={handleChange}
                minLength={3} 
            />
            <Input 
                label="Email: " 
                name='email' 
                type="email" 
                value={formData.email} 
                onChange={handleChange} 
            />
            <Input 
                label="Пароль: " 
                name='password' 
                type="password" 
                value={formData.password} 
                onChange={handleChange}
                minLength={6} 
            />
            <Input 
                label="Номер телефона: " 
                name='phone' 
                type="number" 
                value={formData.phone} 
                onChange={handleChange} 
            />
            <Input 
                label="Страна (город): " 
                name='location' 
                type="text" 
                value={formData.location} 
                onChange={handleChange} 
            />
            <Input 
                label="Возраст: " 
                name='age' 
                type="number" 
                value={formData.age} 
                onChange={handleChange}
                min={1}
                max={120} 
            />

            <button 
                type="submit" 
                disabled={!isValid}
            >
                Зарегистрироваться
            </button>

            {isSubmitted && (
                <p style={{ color: "green"}}>
                    ✅ Успешно! Сейчас вы будете перенаправлены...
                </p>
            )}
        </form>
    );
};

export default RegisterForm;