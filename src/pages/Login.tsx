export default function Login() {
  const login = () => {
    localStorage.setItem("auth", "true");
    window.location.href = "/dashboard";
  };

  return (
    <div className="p-6 text-center">
      <h1 className="text-3xl font-bold mb-4">Login</h1>
      <button
        className="px-4 py-2 bg-blue-600 text-white rounded"
        onClick={login}
      >
        Login
      </button>
    </div>
  );
}
