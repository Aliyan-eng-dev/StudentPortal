import React, { useState } from 'react';
import { db } from "../firebaseConfig";
import { collection, addDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import toast from 'react-hot-toast';

const AddStudent = () => {
  const [name, setName] = useState("");
  const [rollNo, setRollNo] = useState("");
  const [email, setEmail] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const loadingToast = toast.loading("Adding student...");
    try {
      await addDoc(collection(db, "students"), {
        name,
        rollNo,
        email,
        image: imageUrl || "https://via.placeholder.com/150", // Agar empty ho to placeholder
        createdAt: new Date()
      });
      toast.success("Student added successfully!", { id: loadingToast });
      navigate("/");
    } catch (err) {
      toast.error("Error adding student", { id: loadingToast });
    }
  };

  return (
    <div className="max-w-lg mx-auto bg-white p-8 rounded-3xl shadow-xl border border-slate-100">
      <h2 className="text-2xl font-bold text-slate-800 mb-6">New Student Profile</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="text" placeholder="Full Name" className="w-full p-3 border rounded-xl" onChange={(e) => setName(e.target.value)} required />
        <input type="text" placeholder="Roll Number" className="w-full p-3 border rounded-xl" onChange={(e) => setRollNo(e.target.value)} required />
        <input type="email" placeholder="Email Address" className="w-full p-3 border rounded-xl" onChange={(e) => setEmail(e.target.value)} required />
        <input type="text" placeholder="Profile Image URL" className="w-full p-3 border rounded-xl" onChange={(e) => setImageUrl(e.target.value)} />
        <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition">Save Student</button>
      </form>
    </div>
  );
};

export default AddStudent;