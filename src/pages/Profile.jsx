import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import API from "../api/axios";
import MovieCard from "../components/MovieCard";

function Profile() {
  const { user, logout } = useContext(AuthContext);
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      if (!user) return;
      try {
        const { data } = await API.get(`/users/${user._id}`);
        setProfile(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchProfile();
  }, [user]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white px-6 py-12">

      <div className="max-w-5xl mx-auto">

       
        <div className="bg-gray-800 rounded-2xl shadow-xl p-8 flex flex-col md:flex-row items-center gap-6">

          <div className="w-24 h-24 rounded-full bg-red-600 flex items-center justify-center text-3xl font-bold">
            {(profile?.username || user?.username || "U")[0].toUpperCase()}
          </div>

          <div className="flex-1 text-center md:text-left">
            <h2 className="text-3xl font-bold">
              {profile?.username ?? user?.username ?? "Guest"}
            </h2>
            <p className="text-gray-400 mt-1">
              {profile?.email ?? user?.email}
            </p>
          </div>

          <button
            onClick={logout}
            className="bg-red-600 px-6 py-2 rounded-lg hover:bg-red-700 transition"
          >
            Logout
          </button>

        </div>

       
        <div className="mt-12">
          <h3 className="text-2xl font-semibold mb-6">
            🎬 Your Watchlist
          </h3>

          {profile?.watchlist?.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {profile.watchlist.map((m) => (
                <MovieCard key={m._id} movie={m} />
              ))}
            </div>
          ) : (
            <div className="bg-gray-800 p-8 rounded-xl text-center text-gray-400">
              <p>Your watchlist is empty.</p>
              <p className="text-sm mt-2">
                Add movies to your watchlist to see them here.
              </p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

export default Profile;