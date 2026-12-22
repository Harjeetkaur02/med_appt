import { useState } from "react";
import { Link } from "react-router-dom";
import "./Sign_Up.css";

const Sign_Up = () => {

    const [role, setRole] = useState("");
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [errors, setErrors] = useState({});

    const validate = () => {
        const newErrors = {};

        if (!role) {
            newErrors.role = "Please select a role";
        }
        if (name.trim() === "") {
            newErrors.name = "Name cannot be blank";
        } else if (!/^[A-Za-z ]+$/.test(name.trim())) {
            newErrors.name = "Name can only contain letters";
        }
        if (!/^[0-9]{10}$/.test(phone)) {
            newErrors.phone = "Phone number must be exactly 10 digits";
        }
        if (!/^\S+@\S+\.\S+$/.test(email)) {
            newErrors.email = "Enter a valid email address";
        }
        if (password.length < 8) {
            newErrors.password = "Password must be at least 8 characters";
        }
        return newErrors;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const newErrors = validate();
        setErrors(newErrors);

        if (Object.keys(newErrors).length === 0) {

            console.log("Sign up form is valid", { role, name, phone, email });
        }
    };

    const handleReset = () => {
        setRole("");
        setName("");
        setPhone("");
        setEmail("");
        setPassword("");
        setShowPassword(false);
        setErrors({});
    };

    return (
        <div className="signup-page">
            <div className="signup-card">
                <h1>Sign Up</h1>
                <p className="signup-subtitle">Create your StayHealthy account</p>

                <form onSubmit={handleSubmit} onReset={handleReset} noValidate>

                    <div className="signup-group">
                        <label htmlFor="role">Role</label>
                        <select
                            id="role"
                            value={role}
                            onChange={(e) => setRole(e.target.value)}
                            className={errors.role ? "input-error" : ""}
                        >
                            <option value="" disabled>Select role</option>
                            <option value="doctor">Doctor</option>
                            <option value="patient">Patient</option>
                        
                        </select>
                        {errors.role && <p className="error-text">{errors.role}</p>}
                    </div>

                    <div className="signup-group">
                        <label htmlFor="name">Name</label>
                        <input
                            type="text"
                            id="name"
                            placeholder="Enter your name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className={errors.name ? "input-error" : ""}
                        />
                        {errors.name && <p className="error-text">{errors.name}</p>}
                    </div>


                    <div className="signup-group">
                        <label htmlFor="phone">Phone</label>
                        <input
                            type="tel"
                            id="phone"
                            maxLength="10"
                            placeholder="Enter your phone number"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                            className={errors.phone ? "input-error" : ""}
                        />
                        {errors.phone && <p className="error-text">{errors.phone}</p>}
                    </div>

                    <div className="signup-group">
                        <label htmlFor="email">Email</label>
                        <input
                            type="email"
                            id="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className={errors.email ? "input-error" : ""}
                        />
                        {errors.email && <p className="error-text">{errors.email}</p>}
                    </div>

                    <div className="signup-group">
                        <label htmlFor="password">Password</label>
                        <div className="signup-password-wrapper">
                            <input
                                type={showPassword ? "text" : "password"}
                                id="password"
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className={errors.password ? "input-error" : ""}
                            />
                            <i
                                className={showPassword ? "fa fa-eye-slash signup-eye" : "fa fa-eye signup-eye"}
                                onClick={() => setShowPassword(!showPassword)}
                            ></i>
                        </div>
                        {errors.password && <p className="error-text">{errors.password}</p>}
                    </div>

                    <div className="signup-buttons">
                        <button type="submit" className="signup-btn signup-btn-primary">Submit</button>
                        <button type="reset" className="signup-btn signup-btn-secondary">Reset</button>
                    </div>
                </form>

                <p className="signup-login-text">
                    Already a member? <Link to="/login">Login</Link>
                </p>
            </div>
        </div>
    );
};

export default Sign_Up;