
import { useNavigate } from "react-router-dom";

function AdminDashboard() {
    const navigate = useNavigate();

    function handleLogout() {
        // Remove stored authentication tokens
        localStorage.removeItem("access_token");
        localStorage.removeItem("refresh_token");

        // Return to the login page
        navigate("/login", { replace: true });
    }

    return (
        <main className="min-h-screen bg-slate-50 px-5 py-10 sm:px-8">
            <div className="mx-auto max-w-6xl">

                {/* Dashboard Header */}
                <header className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600">
                            Portfolio Administration
                        </p>

                        <h1 className="mt-2 text-3xl font-black text-slate-900 sm:text-4xl">
                            Admin Dashboard
                        </h1>

                        <p className="mt-2 text-slate-600">
                            Welcome! Manage your portfolio and blog from here.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={handleLogout}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-red-700 focus:outline-none focus:ring-4 focus:ring-red-200"
                    >
                        <span aria-hidden="true">↪</span>
                        Logout
                    </button>
                </header>

                {/* Dashboard Cards */}
                <section className="mt-10 grid gap-6 md:grid-cols-2">
                    <article className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:shadow-md">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-2xl">
                            👤
                        </div>

                        <h2 className="mt-5 text-xl font-bold text-slate-900">
                            Portfolio Management
                        </h2>

                        <p className="mt-2 leading-7 text-slate-600">
                            Your profile, skills, experience, education, and projects
                            are managed through your Django backend.
                        </p>

                        <p className="mt-4 text-sm text-slate-500">
                            Editing features will be connected in the next step.
                        </p>
                    </article>

                    <article className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:shadow-md">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-2xl">
                            📝
                        </div>

                        <h2 className="mt-5 text-xl font-bold text-slate-900">
                            Blog Management
                        </h2>

                        <p className="mt-2 leading-7 text-slate-600">
                            Prepare to manage blog posts, categories, tags, publication
                            status, and featured articles.
                        </p>

                        <p className="mt-4 text-sm text-slate-500">
                            Post creation and editing features will be connected later.
                        </p>
                    </article>
                </section>

                {/* Dashboard Actions */}

                {/* Dashboard Actions */}
                <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                    <h2 className="text-lg font-bold text-slate-900">
                        Quick Actions
                    </h2>

                    <div className="mt-5 flex flex-wrap gap-3">
                        <button
                            type="button"
                            onClick={() => navigate("/")}
                            className="rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:bg-indigo-700"
                        >
                            View Public Portfolio
                        </button>
                    </div>
                </section>


                {/* Footer */}
                <footer className="mt-10 border-t border-slate-200 pt-6 text-center text-sm text-slate-500">
                    Own Portfolio + Blog · Admin Dashboard
                </footer>

            </div>
        </main>
    );
}

export default AdminDashboard;
