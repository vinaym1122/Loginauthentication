function Dashboard({logoutUser}){
    const User=localStorage.getItem("user");
    return(
       <div className="bg-white p-10 rounded-xl shadow text-center">
      <h1 className="text-2xl font-bold">Welcome {User} </h1>
      <p className="mt-2 text-gray-600">You are logged in.</p>

      <button
        onClick={logoutUser}
        className="mt-4 bg-red-600 text-white px-4 py-2 rounded"
      >
        Logout
      </button>
    </div>
    );
}
export default Dashboard;