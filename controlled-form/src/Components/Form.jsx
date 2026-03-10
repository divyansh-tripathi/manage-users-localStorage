import React, { useEffect, useState } from "react";
import SkeletonCard from "./SkeletonCards";

const Form = () => {
  const nameRegex = /^[A-Za-z]{2,30}$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRegex = /^\d{10}$/;

  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    dob: "",
    email: "",
    phone: "",
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      const storedUsers = JSON.parse(localStorage.getItem("login") || "[]");
      setUsers(Array.isArray(storedUsers) ? storedUsers : []);
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFormToggle = () => setIsFormOpen(!isFormOpen);

  const handleReset = () => {
    setFormData({ firstName: "", lastName: "", dob: "", email: "", phone: "" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.firstName.trim() || !formData.dob || !formData.email || !formData.phone) {
      alert("Please fill all required fields");
      return;
    }
    if (!nameRegex.test(formData.firstName.trim())) {
      alert("Invalid first name format (2-30 letters)");
      return;
    }
    if (!emailRegex.test(formData.email)) {
      alert("Invalid email format");
      return;
    }
    if (!phoneRegex.test(formData.phone)) {
      alert("Phone number must be 10 digits");
      return;
    }

    const newUser = { 
      ...formData, 
      firstName: formData.firstName.trim(),
      lastName: formData.lastName.trim(),
      id: Date.now() 
    };

    const updatedUsers = [...users, newUser];
    setUsers(updatedUsers);
    localStorage.setItem("login", JSON.stringify(updatedUsers));

    handleReset();
    setIsFormOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-4 md:p-8">
      <div className="text-center max-w-2xl mb-12">
        <button
          type="button"
          onClick={handleFormToggle}
          className="px-8 py-3 mb-8 rounded-2xl bg-indigo-600 text-white font-bold shadow-xl shadow-indigo-200 hover:bg-indigo-700 transition-all active:scale-95"
        >
          {isFormOpen ? "Close Form" : "+ Add New User"}
        </button>

        <h1 className="text-4xl font-extrabold text-gray-900 mb-3 tracking-tight">
          User Directory
        </h1>
        <p className="text-gray-500 font-medium">
          Manage your entries with ease. All data is kept strictly in your local browser storage.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 w-full max-w-7xl">
        {loading ? (
          [1, 2, 3].map(n => <SkeletonCard key={n} />)
        ) : users.length > 0 ? (
          users.map((user) => (
            <div key={user.id} className="group bg-white border border-gray-100 rounded-3xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="flex items-center gap-4 mb-6">
                <div className="h-14 w-14 bg-gradient-to-br from-indigo-500 to-purple-500 text-white rounded-2xl flex items-center justify-center font-bold text-xl shadow-lg shadow-indigo-100">
                  {user.firstName[0]}{user.lastName ? user.lastName[0] : ""}
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-800 leading-tight">
                    {user.firstName} {user.lastName}
                  </h2>
                  <span className="text-xs font-bold text-indigo-500 uppercase tracking-widest">User Profile</span>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex flex-col">
                  <span className="text-[10px] font-black text-gray-400 uppercase tracking-tighter">Email Address</span>
                  <span className="text-gray-700 font-medium truncate">{user.email}</span>
                </div>
                <div className="flex justify-between border-t border-gray-50 pt-4">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-tighter">Phone</span>
                    <span className="text-gray-700 font-medium">{user.phone}</span>
                  </div>
                  <div className="flex flex-col text-right">
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-tighter">Date of Birth</span>
                    <span className="text-gray-700 font-medium">{user.dob}</span>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-24 bg-gray-100/50 rounded-[2rem] border-2 border-dashed border-gray-200 text-center">
            <div className="text-5xl mb-4">☁️</div>
            <h3 className="text-xl font-bold text-gray-400">Database is empty</h3>
            <p className="text-gray-400 text-sm">Tap the button above to populate your directory.</p>
          </div>
        )}
      </div>

      {isFormOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
          <form
            onSubmit={handleSubmit}
            className="relative w-full max-w-lg bg-white rounded-[2rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200"
          >
            <div className="p-8 pb-0 flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-black text-gray-800">New Entry</h2>
                <p className="text-sm text-gray-500">Enter user details below</p>
              </div>
              <button 
                type="button" 
                onClick={handleFormToggle} 
                className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 text-gray-500 hover:bg-red-50 hover:text-red-500 transition-colors"
              >
                ✕
              </button>
            </div>

            <div className="p-8 space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase text-gray-400 ml-1">First Name</label>
                  <input name="firstName" value={formData.firstName} onChange={handleChange} className="w-full border-gray-100 bg-gray-50 rounded-xl p-3 focus:bg-white focus:ring-2 focus:ring-indigo-400 outline-none transition-all" type="text" placeholder="Jane" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase text-gray-400 ml-1">Last Name</label>
                  <input name="lastName" value={formData.lastName} onChange={handleChange} className="w-full border-gray-100 bg-gray-50 rounded-xl p-3 focus:bg-white focus:ring-2 focus:ring-indigo-400 outline-none transition-all" type="text" placeholder="Smith" />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold uppercase text-gray-400 ml-1">Email Address</label>
                <input name="email" value={formData.email} onChange={handleChange} className="w-full border-gray-100 bg-gray-50 rounded-xl p-3 focus:bg-white focus:ring-2 focus:ring-indigo-400 outline-none transition-all" type="email" placeholder="jane@example.com" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase text-gray-400 ml-1">Phone</label>
                  <input name="phone" value={formData.phone} onChange={handleChange} className="w-full border-gray-100 bg-gray-50 rounded-xl p-3 focus:bg-white focus:ring-2 focus:ring-indigo-400 outline-none transition-all" type="tel" placeholder="0000000000" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase text-gray-400 ml-1">DOB</label>
                  <input name="dob" value={formData.dob} onChange={handleChange} className="w-full border-gray-100 bg-gray-50 rounded-xl p-3 focus:bg-white focus:ring-2 focus:ring-indigo-400 outline-none transition-all" type="date" />
                </div>
              </div>
            </div>

            <div className="p-8 pt-0 flex gap-3">
              <button type="button" onClick={handleReset} className="flex-1 py-3 text-gray-400 font-bold hover:text-gray-600 transition-colors">Clear</button>
              <button type="submit" className="flex-[2] bg-indigo-600 text-white py-4 rounded-2xl font-bold shadow-lg shadow-indigo-100 hover:bg-indigo-700 active:scale-95 transition-all">
                Save User
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default Form;