import { SignIn } from "@clerk/clerk-react";

const Login = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0f172a] relative overflow-hidden">
      {/* Decorative Blur Circles */}
      <div className="absolute top-[-10%] left-[-10%] w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[120px]"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[400px] h-[400px] bg-blue-400/10 rounded-full blur-[120px]"></div>

      <div className="relative z-10 w-full max-w-md p-4">
        {/* Logo Section */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-black text-white tracking-tighter">
            STUDENT<span className="text-blue-500">PORTAL</span>
          </h1>
          <p className="text-slate-400 text-sm mt-2 font-medium uppercase tracking-widest">
            Admin Management Suite
          </p>
        </div>

        {/* Customized Clerk Box */}
        <div className="flex justify-center drop-shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
          <SignIn 
            appearance={{
              variables: {
                colorPrimary: '#3b82f6', // Blue-500
                colorText: '#1e293b',    // Slate-800
                colorBackground: '#ffffff',
                borderRadius: '12px',
              },
              elements: {
                card: 'shadow-none border-none bg-white',
                headerTitle: 'text-xl font-bold text-slate-800',
                headerSubtitle: 'text-slate-500 text-sm',
                formButtonPrimary: 
                  'bg-blue-600 hover:bg-blue-700 transition-all text-sm font-bold uppercase py-3 shadow-lg shadow-blue-200',
                socialButtonsBlockButton: 
                  'border border-slate-200 hover:bg-slate-50 transition-colors py-2.5',
                formFieldInput: 
                  'border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-lg py-2.5',
                footerActionText: 'text-slate-500 font-medium',
                footerActionLink: 'text-blue-600 hover:text-blue-700 font-bold',
              }
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default Login;