
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiEye, FiEyeOff, FiLock, FiUser } from "react-icons/fi";
import api from "../api/axios";

function Login() {
    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    async function handleSubmit(event) {
        event.preventDefault();
        setError("");
        setIsLoading(true);

        try {
            const response = await api.post("/auth/login/", {
                username: username.trim(),
                password,
            });

            const access = response.data.access;
            const refresh = response.data.refresh;

            if (!access) {
                throw new Error("The server did not return an access token.");
            }

            localStorage.setItem("access_token", access);

            if (refresh) {
                localStorage.setItem("refresh_token", refresh);
            }

            navigate("/admin", { replace: true });
        } catch (err) {
            setError(
                err.response?.status === 401
                    ? "Invalid username or password."
                    : err.response?.data?.detail ||
                    err.message ||
                    "Login failed. Please try again."
            );
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <main className="flex min-h-screen items-center justify-center bg-slate-50 px-5 py-12">
            <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-xl sm:p-10">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-700">
                    <FiLock size={26} />
                </div>

                <h1 className="mt-6 text-center text-3xl font-black text-slate-900">
                    Admin Login
                </h1>

                <p className="mt-2 text-center leading-6 text-slate-500">
                    Sign in to access the portfolio administration area.
                </p>

                <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                    <div>
                        <label
                            htmlFor="username"
                            className="mb-2 block text-sm font-semibold text-slate-700"
                        >
                            Username
                        </label>

                        <div className="flex items-center gap-3 rounded-xl border border-slate-300 px-4 focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-100">
                            <FiUser className="text-slate-400" />

                            <input
                                id="username"
                                type="text"
                                autoComplete="username"
                                required
                                value={username}
                                onChange={(event) => setUsername(event.target.value)}
                                placeholder="Enter your username"
                                className="w-full py-3 outline-none"
                            />
                        </div>
                    </div>

                    <div>
                        <label
                            htmlFor="password"
                            className="mb-2 block text-sm font-semibold text-slate-700"
                        >
                            Password
                        </label>

                        <div className="flex items-center gap-3 rounded-xl border border-slate-300 px-4 focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-100">
                            <FiLock className="text-slate-400" />

                            <input
                                id="password"
                                type={showPassword ? "text" : "password"}
                                autoComplete="current-password"
                                required
                                value={password}
                                onChange={(event) => setPassword(event.target.value)}
                                placeholder="Enter your password"
                                className="w-full py-3 outline-none"
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword((current) => !current)}
                                aria-label={showPassword ? "Hide password" : "Show password"}
                                className="text-slate-500 hover:text-indigo-600"
                            >
                                {showPassword ? <FiEyeOff /> : <FiEye />}
                            </button>
                        </div>
                    </div>

                    {error && (
                        <p
                            role="alert"
                            className="rounded-xl bg-red-50 p-3 text-sm text-red-700"
                        >
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full rounded-xl bg-indigo-600 px-5 py-3.5 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {isLoading ? "Signing in..." : "Sign in"}
                    </button>
                </form>

                <div className="mt-6 text-center">
                    <Link to="/" className="text-sm font-medium text-indigo-600 hover:text-indigo-800">
                        ← Back to portfolio
                    </Link>
                </div>
            </div>
        </main>
    );
}

export default Login;
