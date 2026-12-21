
import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Home() {


    const navigate = useNavigate();
    const [user, setUser] = useState(null);

    useEffect(() => {

        async function verifyToken() {

            const token = localStorage.getItem("token");

            if (!token) {
                navigate("/login");
                return;
            }

            try {

                const response = await axios.get(
                    "https://loginmodel-jwt.onrender.com/user/profile",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                const data = response.data;

                setUser(data);

            }
            catch (error) {

                console.log(error);

                if (
                    error.response?.status === 401 ||
                    error.response?.status === 403
                ) {
                    localStorage.removeItem("token");
                    navigate("/login");
                }
            }
        }

        verifyToken();


    }, [navigate]);


    function handleLogout() {
        localStorage.removeItem("token");
        navigate("/login");
    }


    return (
        <div className="container mt-5">

            <div className="row justify-content-center">

                <div className="col-md-5">

                    <div className="card shadow border-0">

                        <div className="card-header bg-primary text-white text-center py-3">

                            <h4 className="mb-0">
                                User Profile
                            </h4>

                        </div>

                        <div className="card-body p-4">

                            {user ? (
                                <>
                                    <div className="text-center mb-4">

                                        <div className="rounded-circle bg-primary text-white d-inline-flex justify-content-center align-items-center"
                                            style={{ width: "80px", height: "80px", fontSize: "30px" }}>
                                            {user.name.charAt(0).toUpperCase()}
                                        </div>

                                        <h4 className="mt-3 mb-1">
                                            {user.name}
                                        </h4>

                                        <p className="text-muted">
                                            User Account
                                        </p>

                                    </div>

                                    <div className="bg-light rounded p-3 mb-3">

                                        <p className="mb-2">
                                            <strong>ID:</strong> {user.id}
                                        </p>

                                        <hr />

                                        <p className="mb-0">
                                            <strong>Email:</strong> {user.email}
                                        </p>

                                    </div>

                                    <button
                                        className="btn btn-danger w-100"
                                        onClick={handleLogout}
                                    >
                                        Logout
                                    </button>
                                </>
                            ) : (
                                <p className="text-center">
                                    Loading Profile...
                                </p>
                            )}

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Home;
