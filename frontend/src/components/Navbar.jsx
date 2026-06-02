export default function Navbar() {
  const logout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  return (
    <div>
      <button onClick={logout}>Logout</button>
    </div>
  );
}