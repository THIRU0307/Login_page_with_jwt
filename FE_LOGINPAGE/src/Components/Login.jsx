import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";



function Login() {
    
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('')
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)

    async function handleSubmit(e) {
        e.preventDefault();
        setError('')
        setLoading(true)


        console.log({
            email,
            password
        });
        try {


            const login = {
                email,
                password
            }

            const req = await axios.post("https://loginmodel-jwt.onrender.com/page/login", login)

            console.log(req.data);


            if (req.status === 200 && req.data.login === true && req.data.token) {
                localStorage.setItem('token', req.data.token)
                navigate('/home', { replace: true })
                setError("")
            }
            else if (req.data.login === false) {
                setError('Incorrect Email or password.')
            }
            else {
                setError('Login failed. Check your details or try again later.')
            }
        }

        catch {
            setError('Unable to reach the server or read its response. Please try again.')
        } finally {
            setLoading(false)
        }


    }







    return (
        <>

            <div className="container-fluid min-vh-100 bg-success-subtle d-flex justify-content-center align-items-center">

                <div className="card border-0 shadow-lg rounded-4 p-4 p-md-5"
                    style={{ maxWidth: "450px", width: "100%" }}>

                    <h2 className="text-center fw-bold mb-2">
                        Welcome back
                    </h2>

                    <p className="text-center text-secondary mb-4">
                        Log in to your account
                    </p>

                    <form onSubmit={handleSubmit}>

                        {/* Email */}

                        <div className="mb-3">
                            <label className="form-label fw-semibold">
                                Email address
                            </label>

                            <div className="input-group">
                                <span className="input-group-text bg-white">
                                    <i className="bi bi-envelope"></i>
                                </span>

                                <input
                                    type="email"
                                    className="form-control"
                                    placeholder="Enter your email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        {/* Password */}

                        <div className="mb-2">
                            <label className="form-label fw-semibold">
                                Password
                            </label>

                            <div className="input-group">
                                <span className="input-group-text bg-white">
                                    <i className="bi bi-lock"></i>
                                </span>

                                <input
                                    type={showPassword ? "text" : "password"}
                                    className="form-control"
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />

                                <button
                                    type="button"
                                    className="input-group-text bg-white"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    <i className={`bi ${showPassword ? "bi-eye" : "bi-eye-slash"}`}></i>
                                </button>
                            </div>
                        </div>

                        {/* Forgot Password */}

                        <div className="text-end mb-4">
                            <a href="/forgot-password"
                                className="text-success text-decoration-none small">
                                Forgot password?
                            </a>
                        </div>

                        {/* Login Button */}

                        <button
                            type="submit"
                            className="btn btn-success w-100 fw-semibold py-2 m-1"

                        >
                            {loading ? 'Please wait…' : 'Log in'}
                        </button>
                    </form>

                    {error && <p role="alert" className="alert alert-danger m-1 p-1">{error}</p>}

                    <p className="text-center text-secondary small mt-4 mb-0">
                        Don't have an account?

                        <Link
                            to="/"
                            className="text-success text-decoration-none fw-semibold ms-1">
                            Sign up
                        </Link>
                    </p>

                </div>
            </div>

        </>
    )
}
export default Login