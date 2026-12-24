import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { API_URL } from "../../config";
import "./Login.css";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [errors, setErrors] = useState({});
    const [showerr, setShowerr] = useState(""); 
    const navigate = useNavigate();

    useEffect(() => {
        if (sessionStorage.getItem("auth-token")) {
            navigate("/");
        }
    }, [navigate]);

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

    const login = async (e) => {
        e.preventDefault();
        setShowerr("");

        const newErrors = validate();
        setErrors(newErrors);
        if (Object.keys(newErrors).length > 0) return; 

        try {
        
            const res = await fetch(`${API_URL}/api/auth/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            });

            const json = await res.json();

            if (json.authtoken) {
           
                sessionStorage.setItem("auth-token", json.authtoken);
                sessionStorage.setItem("email", email);

                navigate("/"); 
                window.location.reload(); 
            } else if (json.errors) {
                setShowerr(json.errors[0].msg);
            } else {
                setShowerr(json.error || "Login failed");
            }
        } catch (err) {
            setShowerr("Could not reach the server. Is it running?");
        }
    };

    const handleReset = () => {
        setEmail("");
        setPassword("");
        setShowPassword(false);
        setErrors({});
        setShowerr("");
    };

    return (
        <div className="login-page">
            <div className="login-card">
                <h1>Login</h1>
                <p className="login-subtitle">Welcome back! Please login to your account</p>

                <form onSubmit={login} onReset={handleReset} noValidate>
                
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

                   
                    {showerr && <p className="error-text server-error">{showerr}</p>}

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