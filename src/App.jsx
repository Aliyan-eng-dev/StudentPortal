import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { SignedIn, SignedOut } from "@clerk/clerk-react";
import { Toaster } from "react-hot-toast";

// Imports - In ke paths aur spelling lazmi check karein
import Login from "./pages/Login"; 
import Dashboard from "./pages/Dashboard";
import AddStudent from "./pages/AddStudent";
import StudentDetails from "./pages/StudentDetails";
import Header from "./components/Header";
import Footer from "./components/Footer";

function App() {
  return (
    <BrowserRouter>
    <Toaster position="top-center" reverseOrder={false} />
      <Routes>
        {/* 1. LOGIN PAGE: Sirf tab dikhega jab user signed out ho */}
        <Route 
          path="/login/*" 
          element={
            <SignedOut>
              <Login />
            </SignedOut>
          } 
        />

        {/* 2. PROTECTED APP: Login ke baad ye hissa chalega */}
        <Route
          path="/*"
          element={
            <>
              <SignedIn>
                <div className="min-h-screen flex flex-col bg-slate-50">
                  <Header />
                  <main className="flex-grow container mx-auto p-6">
                    <Routes>
                      <Route path="/" element={<Dashboard />} />
                      <Route path="/add" element={<AddStudent />} />
                      <Route path="/students/:id" element={<StudentDetails />} />
                      {/* Kisi bhi ghalat path pe Dashboard pe bhej do */}
                      <Route path="*" element={<Navigate to="/" />} />
                    </Routes>
                  </main>
                  <Footer />
                </div>
              </SignedIn>

              {/* Agar user login nahi hai aur kisi bhi aur path pe jane ki koshish kare */}
              <SignedOut>
                <Navigate to="/login" />
              </SignedOut>
            </>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;