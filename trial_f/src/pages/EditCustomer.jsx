import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

const EditCustomer = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", phone: "", measurements: {} });

  useEffect(() => {
    axios.get(`http://localhost:5000/api/customers/${id}`)
      .then(res => setForm(res.data))
      .catch(err => console.log(err));
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.put(`http://localhost:5000/api/customers/${id}`, form);
    navigate("/");
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Edit Customer</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="text" name="name" className="border p-2 w-full" value={form.name} onChange={handleChange} />
        <input type="text" name="phone" className="border p-2 w-full" value={form.phone} onChange={handleChange} />
        <button type="submit" className="bg-blue-500 text-white p-2 rounded w-full">Save Changes</button>
      </form>
    </div>
  );
};

export default EditCustomer;
