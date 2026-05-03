import { useState, useEffect } from "react";
import { db } from "../firebaseConfig";
import { collection, onSnapshot, query, orderBy, doc, deleteDoc } from "firebase/firestore"; // deleteDoc add kiya
import { Link } from "react-router-dom";
import { FiUserPlus, FiSearch, FiEdit2, FiTrash2 } from "react-icons/fi";
import toast from "react-hot-toast"; // Notification ke liye
const rowColors = [
  "bg-blue-50/50 border-blue-100",
  "bg-purple-50/50 border-purple-100",
  "bg-emerald-50/50 border-emerald-100",
  "bg-amber-50/50 border-amber-100",
  "bg-rose-50/50 border-rose-100"
];

const Dashboard = () => {
    // Students ki counting ke liye
  const [students, setStudents] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const totalStudents = students.length;
  
  const recentAdmissions = students.filter(s => {
    const oneDayAgo = new Date().getTime() - (24 * 60 * 60 * 1000);
    // Yahan condition poori karein
    return (s.createdAt?.seconds * 1000) > oneDayAgo;
  }).length;
  // Firebase se Real-time data lena
  useEffect(() => {
    const q = query(collection(db, "students"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setStudents(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
    return () => unsubscribe();
  }, []);

  // DELETE FUNCTION: Is se database se data delete hoga
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      try {
        await deleteDoc(doc(db, "students", id));
        toast.success("Student deleted successfully!");
      } catch (error) {
        toast.error("Failed to delete student");
        console.error("Delete Error:", error);
      }
    }
  };

  // Search filter logic
  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.rollNo.includes(searchTerm)
  );

  return (
    <div className="space-y-6">
      {/* Upper Section */}
      <div className="flex justify-between items-center bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Student Directory</h1>
          <p className="text-slate-500 text-sm">Manage your {students.length} enrolled students</p>
        </div>
        <Link to="/add" className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl flex items-center gap-2 transition-all shadow-lg shadow-blue-200">
          <FiUserPlus /> Add New
        </Link>
      </div>

      {/* Search Bar */}
      <div className="relative max-w-md">
        <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input 
          type="text" 
          placeholder="Search by name or roll no..." 
          className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Table Section */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Student Details</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Roll Number</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
  {filteredStudents.map((student, index) => {
    // Ye line har row ko ek alag color deti hai
    const colorClass = rowColors[index % rowColors.length];

    return (
      <tr key={student.id} className={`${colorClass} border-b transition-all`}>
        {/* Student Detail Column */}
        <td className="px-6 py-4 flex items-center gap-4">
          <img src={student.image} className="w-12 h-12 rounded-full border-2 border-white" />
          <div>
            <div className="font-bold">{student.name}</div>
            <div className="text-xs text-gray-500">{student.email}</div>
          </div>
        </td>

        {/* Roll No Column */}
        <td className="px-6 py-4">{student.rollNo}</td>

        {/* Buttons Column */}
        <td className="px-6 py-4 text-right">
          <div className="flex justify-end gap-2">
            <Link to={`/students/${student.id}`} className="p-2 bg-white rounded-lg text-blue-600"><FiEdit2 /></Link>
            <button onClick={() => handleDelete(student.id)} className="p-2 bg-white rounded-lg text-red-500"><FiTrash2 /></button>
          </div>
        </td>
      </tr>
    );
  })}
</tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;