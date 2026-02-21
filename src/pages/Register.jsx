import React, { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function Register() {
	const { register } = useContext(AuthContext);
	const [form, setForm] = useState({ username: "", email: "", password: "" });
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState(null);
	const navigate = useNavigate();

	const submit = async (e) => {
		e.preventDefault();
		setLoading(true);
		try {
			setError(null);
			await register(form);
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
					<h2 className="text-2xl font-bold">Create account</h2>
				</div>

				<form onSubmit={submit} className="space-y-4">
					{error && (
						<div className="p-3 bg-red-50 text-red-700 rounded">{error}</div>
					)}
					<input
						className="w-full p-3 border rounded"
						placeholder="Name"
						value={form.username}
						onChange={(e) => setForm({ ...form, username: e.target.value })}
						required
					/>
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
						{loading ? "Creating..." : "Create account"}
					</button>
				</form>

				<div className="mt-4 text-sm text-center">
					Already have an account? <Link to="/login" className="text-indigo-600">Sign in</Link>
				</div>
			</div>
		</div>
	);
}

export default Register;
