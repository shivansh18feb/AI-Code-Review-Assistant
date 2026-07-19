import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { ToastContainer, toast } from "react-toastify";
import { loginUser } from "../../services/authService";

function Login() {

    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm();

    const onSubmit = async (data) => {

        try {

            const response = await loginUser(data);

            localStorage.setItem("token", response.token);
            if (response.userId) localStorage.setItem("userId", response.userId);
            if (response.userName) localStorage.setItem("userName", response.userName);
            if (response.role) localStorage.setItem("role", response.role);

            toast.success(response.message);

            setTimeout(() => {
                navigate("/dashboard");
            }, 1000);

        } catch (error) {

            toast.error(
                error.response?.data?.message || "Invalid email or password"
            );

        }

    };

    return (
        <div className="container vh-100 d-flex justify-content-center align-items-center">

            <ToastContainer />

            <div className="card shadow p-4" style={{ width: "400px" }}>

                <h2 className="text-center mb-4">
                    AI Code Review Assistant
                </h2>

                <form onSubmit={handleSubmit(onSubmit)}>

                    <div className="mb-3">

                        <label className="form-label">
                            Email
                        </label>

                        <input
                            type="email"
                            className="form-control"
                            placeholder="Enter your email"
                            {...register("email", {
                                required: "Email is required"
                            })}
                        />

                        <small className="text-danger">
                            {errors.email?.message}
                        </small>

                    </div>

                    <div className="mb-3">

                        <label className="form-label">
                            Password
                        </label>

                        <input
                            type="password"
                            className="form-control"
                            placeholder="Enter your password"
                            {...register("password", {
                                required: "Password is required"
                            })}
                        />

                        <small className="text-danger">
                            {errors.password?.message}
                        </small>

                    </div>

                    <button
                        className="btn btn-primary w-100"
                        type="submit"
                    >
                        Login
                    </button>

                </form>

                <p className="text-center mt-3">
                    Don't have an account?{" "}
                    <Link to="/register">Register</Link>
                </p>

                <p className="text-center mt-1">
                    <Link to="/reset-password" className="text-muted small">
                        Forgot your password?
                    </Link>
                </p>

            </div>

        </div>
    );
}

export default Login;