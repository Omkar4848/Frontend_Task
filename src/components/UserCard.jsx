import React from "react";

const UserCard = ({ name, email }) => {
  return (
    <div
      className="w-full max-w-xs mx-auto bg-white shadow-lg rounded-2xl p-6 border border-gray-100 
                    flex flex-col items-center transition-transform transform hover:scale-105 
                    hover:shadow-xl duration-300 ease-in-out"
    >
      {/* Avatar Placeholder */}
      <div
        className="w-20 h-20 flex items-center justify-center bg-gradient-to-r from-blue-500 to-indigo-500 
                      text-white text-2xl font-bold rounded-full shadow-md mb-4"
      >
        {name?.charAt(0)}
      </div>

      {/* User Info */}
      <h3 className="text-xl font-semibold text-gray-800">{name}</h3>
      <p className="text-gray-500 text-sm mt-1">{email}</p>

      {/* Actions */}
      <div className="mt-4 flex gap-3">
        <button
          className="px-4 py-2 text-sm rounded-lg bg-blue-500 text-white font-medium 
                           hover:bg-blue-600 transition-colors duration-300"
        >
          View
        </button>
        <button
          className="px-4 py-2 text-sm rounded-lg bg-gray-100 text-gray-700 font-medium 
                           hover:bg-gray-200 transition-colors duration-300"
        >
          Message
        </button>
      </div>
    </div>
  );
};

export default UserCard;
