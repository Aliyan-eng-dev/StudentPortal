import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { db } from "../firebaseConfig";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { FiArrowLeft, FiSave, FiEdit3, FiX } from "react-icons/fi";
import toast from "react-hot-toast";

const StudentDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  // States for data and editing
  const [student, setStudent] = useState({ name: "", rollNo: "", email: "", image: "" });
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStudent = async () => {
      try {
        const docRef = doc(db, "students", id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setStudent(docSnap.data());
        }
      } catch (error) {
        toast.error("Error fetching data");
      } finally {
        setLoading(false);
      }
    };
    fetchStudent();
  }, [id]);

  // Update function to save changes in Firebase
  const handleUpdate = async () => {
    const loadingToast = toast.loading("Updating profile...");
    try {
      const docRef = doc(db, "students", id);
      await updateDoc(docRef, student);
      toast.success("Profile updated successfully!", { id: loadingToast });
      setIsEditing(false); // Close edit mode
    } catch (error) {
      toast.error("Update failed!", { id: loadingToast });
    }
  };

  if (loading) return <div className="flex justify-center mt-20"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div></div>;

  return (
    <div className="max-w-3xl mx-auto">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-slate-600 mb-6 font-medium">
        <FiArrowLeft /> Back
      </button>

      <div className="bg-white rounded-[2rem] shadow-xl overflow-hidden border border-slate-100">
        <div className="h-32 bg-gradient-to-r from-indigo-600 to-blue-600 relative">
          <div className="absolute -bottom-12 left-10">
            <img src={student.image || "https://via.placeholder.com/150"} className="w-28 h-28 rounded-3xl border-4 border-white object-cover shadow-lg" />
          </div>
          <button 
            onClick={() => setIsEditing(!isEditing)} 
            className="absolute right-6 bottom-4 bg-white/20 backdrop-blur-md text-white p-2 rounded-xl hover:bg-white/30"
          >
            {isEditing ? <FiX size={20} /> : <FiEdit3 size={20} />}
          </button>
        </div>

        <div className="pt-16 px-10 pb-10">
          <div className="space-y-4">
            {/* Conditional Rendering: Agar editing true hai to Input dikhao, warna Text */}
            <div>
              <label className="text-xs font-bold text-slate-400 uppercase">Full Name</label>
              {isEditing ? (
                <input 
                  className="w-full p-2 border rounded-lg mt-1 outline-blue-500"
                  value={student.name}
                  onChange={(e) => setStudent({...student, name: e.target.value})}
                />
              ) : (
                <h1 className="text-2xl font-bold text-slate-800">{student.name}</h1>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase">Roll Number</label>
                {isEditing ? (
                  <input 
                    className="w-full p-2 border rounded-lg mt-1"
                    value={student.rollNo}
                    onChange={(e) => setStudent({...student, rollNo: e.target.value})}
                  />
                ) : (
                  <p className="text-slate-700">{student.rollNo}</p>
                )}
              </div>
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase">Email</label>
                {isEditing ? (
                  <input 
                    className="w-full p-2 border rounded-lg mt-1"
                    value={student.email}
                    onChange={(e) => setStudent({...student, email: e.target.value})}
                  />
                ) : (
                  <p className="text-slate-700">{student.email}</p>
                )}
              </div>
            </div>

            {isEditing && (
              <button 
                onClick={handleUpdate}
                className="w-full mt-6 bg-blue-600 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-blue-700 transition"
              >
                <FiSave /> Save Changes
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDetails;