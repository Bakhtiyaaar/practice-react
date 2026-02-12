const Input = ({ label, name, type = "text", min, max, minLength, value, onChange }) => {
    return (
        <div>
            <label>{label}</label>
            <input 
                name={name}
                type={type}
                required
                min={min}
                max={max}
                minLength={minLength}
                value={value}      
                onChange={onChange} 
            />
        </div>
    );
};

export default Input;