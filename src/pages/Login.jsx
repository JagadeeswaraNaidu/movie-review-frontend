import React, { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function Login() {
	const { login } = useContext(AuthContext);
	const [form, setForm] = useState({ email: "", password: "" });
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState(null);
	const navigate = useNavigate();

	const submit = async (e) => {
		e.preventDefault();
		setLoading(true);
		try {
			setError(null);
			await login(form);
			navigate("/");
		} catch (err) {
			const resp = err.response?.data;
			if (resp?.errors) {
				setError(resp.errors.map((x) => x.msg).join("; "));
			} else if (resp?.message) {
				setError(resp.message);
			} else {
				setError(err.message);
			}
			console.error(err);
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="min-h-[70vh] flex items-center justify-center page-bg-auth">
			<div className="w-full max-w-md bg-white p-8 rounded-lg shadow-lg">
				<div className="flex items-center gap-3 mb-6">
					<img src="/assets/logo.svg" alt="logo" className="h-10" />
					<h2 className="text-2xl font-bold">Welcome back</h2>
				</div>

				<form onSubmit={submit} className="space-y-4">
					{error && (
						<div className="p-3 bg-red-50 text-red-700 rounded">{error}</div>
					)}
					<input
						className="w-full p-3 border rounded"
						placeholder="Email"
						value={form.email}
						onChange={(e) => setForm({ ...form, email: e.target.value })}
						required
					/>
					<input
						className="w-full p-3 border rounded"
						placeholder="Password"
						type="password"
						value={form.password}
						onChange={(e) => setForm({ ...form, password: e.target.value })}
						required
					/>

					<button className="btn w-full" type="submit" disabled={loading}>
						{loading ? "Signing in..." : "Sign in"}
					</button>
				</form>

				<div className="mt-4 text-sm text-center">
					Don't have an account? <Link to="/register" className="text-indigo-600">Register</Link>
				</div>
			</div>
		</div>
	);
}

export default Login;
