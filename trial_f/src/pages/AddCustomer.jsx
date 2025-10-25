import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const AddCustomer = () => {
  const [form, setForm] = useState({ name: "", phone: "", measurements: { chest: 0, waist: 0, hip: 0, length: 0 } });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleMeasurementChange = (e) => {
    setForm({
      ...form,
      measurements: { ...form.measurements, [e.target.name]: e.target.value }
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/api/customers", form);
    navigate("/");
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Add Customer</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="text" name="name" placeholder="Name" className="border p-2 w-full" onChange={handleChange} required />
        <input type="text" name="phone" placeholder="Phone" className="border p-2 w-full" onChange={handleChange} required />
        <h2 className="text-xl font-semibold mt-4">Measurements</h2>
        <input type="number" name="chest" placeholder="Chest" className="border p-2 w-full" onChange={handleMeasurementChange} />
        <input type="number" name="waist" placeholder="Waist" className="border p-2 w-full" onChange={handleMeasurementChange} />
        <input type="number" name="hip" placeholder="Hip" className="border p-2 w-full" onChange={handleMeasurementChange} />
        <input type="number" name="length" placeholder="Length" className="border p-2 w-full" onChange={handleMeasurementChange} />
        <button type="submit" className="bg-blue-500 text-white p-2 rounded w-full">Add Customer</button>
      </form>
    </div>
  );
};

export default AddCustomer;
