import { useState } from "react";
import "./App.css";

function Registration() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    age: "",
    gender: "",
    course: "",
    address: "",
    terms: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    localStorage.setItem(
      "registrationData",
      JSON.stringify(formData)
    );

    console.log("Saved Data:", formData);

    alert("Registration successful!");
  };

  return (
    <div className="page">

      <div className="registration-card">

        {/* ================= LEFT SIDE ================= */}
        <form
          className="Registration-form"
          onSubmit={handleSubmit}
        >
          <h1>Registration</h1>

          <p className="subtitle">
            Create your account and get started
          </p>

          {/* Name */}
          <div className="form-group">
            <label htmlFor="name">Name</label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              id="name"
              placeholder="Enter your name"
            />
          </div>

          {/* Email */}
          <div className="form-group">
            <label htmlFor="email">Email</label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              id="email"
              placeholder="Enter your email"
            />
          </div>

          {/* Password */}
          <div className="form-group">
            <label htmlFor="password">Password</label>

            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              id="password"
              placeholder="Enter your password"
            />
          </div>

          {/* Phone */}
          <div className="form-group">
            <label htmlFor="phone">Phone</label>

            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              id="phone"
              placeholder="1234567890"
            />
          </div>

          {/* Age */}
          <div className="form-group">
            <label htmlFor="age">Age</label>

            <input
              type="number"
              name="age"
              value={formData.age}
              onChange={handleChange}
              id="age"
              placeholder="Enter your age"
            />
          </div>

          {/* Gender */}
          <div className="form-group">
            <label>Gender</label>

            <div className="radio-group">

              <label>
                <input
                  type="radio"
                  name="gender"
                  value="Male"
                  checked={formData.gender === "Male"}
                  onChange={handleChange}
                />
                Male
              </label>

              <label>
                <input
                  type="radio"
                  name="gender"
                  value="Female"
                  checked={formData.gender === "Female"}
                  onChange={handleChange}
                />
                Female
              </label>

              <label>
                <input
                  type="radio"
                  name="gender"
                  value="Other"
                  checked={formData.gender === "Other"}
                  onChange={handleChange}
                />
                Other
              </label>

            </div>
          </div>

          {/* Course */}
          <div className="form-group">
            <label htmlFor="course">Course</label>

            <select
              name="course"
              value={formData.course}
              onChange={handleChange}
              id="course"
            >
              <option value="">Select course</option>
              <option value="Full Stack">Full Stack</option>
              <option value="Marketing">Marketing</option>
              <option value="HR">HR</option>
              <option value="Sales">Sales</option>
            </select>
          </div>

          {/* Address */}
          <div className="form-group address-group">
            <label htmlFor="address">Address</label>

            <textarea
              rows="3"
              name="address"
              value={formData.address}
              onChange={handleChange}
              id="address"
              placeholder="Enter your address"
            />
          </div>

          {/* Terms */}
          <label className="terms">
            <input
              type="checkbox"
              name="terms"
              checked={formData.terms}
              onChange={handleChange}
            />

            Accept Terms & Conditions
          </label>

          {/* Button */}
          <button type="submit">
            Register
          </button>

        </form>


        {/* ================= RIGHT SIDE ================= */}

        <div className="image-section">

          <img
            src="https://tse2.mm.bing.net/th/id/OIP.FIDb5vTjItqjM0Qf91-3fgHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"
            alt="Registration"
          />

          <div className="image-overlay">
            <h2>Welcome!</h2>

            <p>
              Start your journey with us.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Registration;