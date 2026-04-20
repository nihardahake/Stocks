import React, { useEffect, useState } from 'react';
import './App.css';
import Stock from './components/Stock';
import Login from './components/Login';
import { auth } from './firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200">
      {user ? (
        <div className="max-w-5xl mx-auto">

          {/* 🔷 Top Navbar */}
          <div className="flex justify-between items-center p-4 md:p-6 bg-white shadow-md rounded-b-2xl">
            <div>
              <h1 className="text-xl md:text-2xl font-bold text-indigo-600">
                📈 StockQuery
              </h1>
              <p className="text-sm text-slate-500">
                Welcome back
              </p>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-right hidden sm:block">
                <p className="text-xs text-slate-400">Signed in as</p>
                <p className="text-sm font-medium text-slate-700">
                  {user.email}
                </p>
              </div>

              <button
                onClick={() => signOut(auth)}
                className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition shadow"
              >
                Logout
              </button>
            </div>
          </div>

          {/* 🔷 Main Content */}
          <div className="p-4 md:p-6">
            <div className="bg-white rounded-2xl shadow-lg p-6 transition transform hover:scale-[1.01]">
              <Stock />
            </div>
          </div>

        </div>
      ) : (
        <div className="flex items-center justify-center min-h-screen">
          <div className="bg-white p-6 rounded-2xl shadow-lg w-full max-w-md">
            <h2 className="text-xl font-semibold text-center mb-4 text-indigo-600">
              🔐 Login to StockQuery
            </h2>
            <Login />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
