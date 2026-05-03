import { createContext, useState, useEffect } from "react";
import { db } from "../firebaseConfig"; 
import { collection, onSnapshot } from "firebase/firestore";

export const StudentContext = createContext();

export const StudentProvider = ({ children }) => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "students"), (snapshot) => {
      setStudents(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      setLoading(false);
    });
    return () => unsub();
  }, []);

  return (
    <StudentContext.Provider value={{ students, loading }}>
      {children}
    </StudentContext.Provider>
  );
};