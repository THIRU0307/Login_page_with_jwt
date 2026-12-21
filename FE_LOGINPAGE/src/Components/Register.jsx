import axios from "axios";
import { useState } from "react";
import { Link } from "react-router-dom";


function Register() {
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('')
    const [success, setSuccess] = useState(false)
    const [loading, setLoading] = useState(false)

    async function handleSubmit(e) {
        e.preventDefault();
        setError("")
        setSuccess(false)
        setLoading(true)

        console.log({
            name,
            phone,
            email,
            password
        });

        try {
            const mydetails = {
                name,
                phone,
                email,
                password
            }
            const req = await axios.post("https://loginmodel-jwt.onrender.com/page/register", mydetails)

            console.log(req.data)


            if (req.status == 200 && req.data.data?._id) {
                setSuccess(true)
                setPassword('')
                setEmail('')
                setPhone('')
                setName('')
            } else {
                setSuccess(false)
                setError('Registration failed. Check your details and try again.')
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
                        Create your account
                    </h2>


                    <p className="text-center text-secondary mb-4">
                        Start your journey with us
                    </p>

                    <form onSubmit={handleSubmit}>

                        {/* Name */}

                        <div className="mb-3">
                            <label className="form-label fw-semibold">
                                Full name
                            </label>

                            <div className="input-group">
                                <span className="input-group-text bg-white">
                                    <i className="bi bi-person"></i>
                                </span>

                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter your full name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        {/* Phone */}

                        <div className="mb-3">
                            <label className="form-label fw-semibold">
                                Phone number
                            </label>

                            <div className="input-group">
                                <span className="input-group-text bg-white">
                                    <i className="bi bi-telephone"></i>
                                </span>

                                <input
                                    type="tel"
                                    className="form-control"
                                    placeholder="Enter your phone number"
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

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

                        <div className="mb-4">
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

                        {/* Register Button */}

                        <button
                            type="submit"
                            className="btn btn-success w-100 fw-semibold py-2"

                        >
                            {loading ? 'Please wait…' : 'Register'}
                        </button>

                        {error && <p role="alert">{error}</p>}
                        {success && <p role="status">Account created. You can now log in.</p>}

                        <p className="text-center text-secondary small mt-3 mb-0">
                            Already have an account?
                            <Link to="/login" className="text-success text-decoration-none ms-1">
                                Login
                            </Link>
                        </p>
                    </form>
                </div>

            </div>

        </>

    )

}
export default Register