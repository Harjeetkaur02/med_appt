import { useState } from "react";
import { Link } from "react-router-dom";
import "./Login.css";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [errors, setErrors] = useState({});

    const validate = () => {
        const newErrors = {};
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

            console.log("Login form is valid", { email });
        }
    };

    const handleReset = () => {
        setEmail("");
        setPassword("");
        setShowPassword(false);
        setErrors({});
    };

    return (
        <div className="login-page">
            <div className="login-card">
                <h1>Login</h1>
                <p className="login-subtitle">Welcome back! Please login to your account</p>

                <form onSubmit={handleSubmit} onReset={handleReset} noValidate>

                    <div className="login-group">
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

                    <div className="login-group">
                        <label htmlFor="password">Password</label>
                        <div className="login-password-wrapper">
                            <input
                                type={showPassword ? "text" : "password"}
                                id="password"
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className={errors.password ? "input-error" : ""}
                            />
                            <i
                                className={showPassword ? "fa fa-eye-slash login-eye" : "fa fa-eye login-eye"}
                                onClick={() => setShowPassword(!showPassword)}
                            ></i>
                        </div>
                        {errors.password && <p className="error-text">{errors.password}</p>}
                    </div>

                    <p className="login-forgot">Forgot Password?</p>

                    <div className="login-buttons">
                        <button type="submit" className="login-btn login-btn-primary">Login</button>
                        <button type="reset" className="login-btn login-btn-secondary">Reset</button>
                    </div>
                </form>

                <p className="login-signup-text">
                    Are you a new member? <Link to="/signup">Sign Up Here</Link>
                </p>
            </div>
        </div>
    );
};

export default Login;