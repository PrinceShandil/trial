import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const Home = () => {
  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    axios.get(`http://localhost:5000/api/customers?search=${search}`)
      .then(res => setCustomers(res.data))
      .catch(err => console.log(err));
  }, [search]);

  const deleteCustomer = (id) => {
    axios.delete(`http://localhost:5000/api/customers/${id}`)
      .then(() => setCustomers(customers.filter(c => c._id !== id)))
      .catch(err => console.log(err));
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Customer List</h1>
      <input
        type="text"
        placeholder="Search customer..."
        className="border p-2 w-full mb-4"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <Link to="/add" className="bg-blue-500 text-white p-2 rounded">Add Customer</Link>
      <table className="w-full mt-4 border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">Name</th>
            <th className="border p-2">Phone</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {customers.map((c) => (
            <tr key={c._id} className="border">
              <td className="border p-2">{c.name}</td>
              <td className="border p-2">{c.phone}</td>
              <td className="border p-2">
                <Link to={`/edit/${c._id}`} className="text-blue-500">Edit</Link>
                <button onClick={() => deleteCustomer(c._id)} className="text-red-500 ml-4">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Home;
