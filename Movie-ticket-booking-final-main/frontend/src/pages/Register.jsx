import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    try {
      const payload = {
        ...form,
        email: form.email.trim().toLowerCase(),
      };
      await axios.post("http://localhost:5000/api/auth/register", payload);
      alert("Registered successfully! Please login.");
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    }
  }

  return (
    <div className="flex h-screen">

      {/* LEFT IMAGE */}
      <div
        className="w-3/5 bg-cover bg-center"
        style={{ backgroundImage: "url('/login.png')" }}
      ></div>

      {/* RIGHT FORM */}
      <div className="w-2/5 bg-white flex items-center justify-center">
        <div className="w-full max-w-md p-8">

          <h2 className="text-3xl font-bold mb-2 text-gray-800">
            Create your account
          </h2>

          <p className="text-gray-500 mb-6">
            Join TicketTamasha to book seats instantly.
          </p>

          {error && <p className="text-red-500 mb-3">{error}</p>}

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              className="w-full p-3 border rounded-md"
              placeholder="Your Name"
              name="name"                         
              value={form.name}                   
              onChange={handleChange}              
              required
            />
            <input
              className="w-full p-3 border rounded-md"
              placeholder="Email"
              type="email"
              name="email"                       
              value={form.email}                 
              onChange={handleChange}              
              required
            />
            <input
              className="w-full p-3 border rounded-md"
              type="password"
              placeholder="Password"
              name="password"                    
              value={form.password}               
              onChange={handleChange}             
              required
            />

            <button
              type="submit"                      
              className="w-full py-3 rounded-full text-white bg-gradient-to-r from-purple-500 to-indigo-500"
            >
              Create account
            </button>
          </form>

          <div className="mt-6 text-center text-gray-500">
            Already have an account?{" "}
            <Link to="/login" className="text-indigo-500 font-medium">
              Sign in
            </Link>
          </div>

        </div>
      </div>

    </div>
  );
}

export default Register;