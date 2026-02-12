const Button = ({ text = "Зарегистрироваться", type = 'button', disabled }) => {
    return (
        <button type={type} disabled={disabled}>
            {text}
        </button>
    );
};

export default Button;