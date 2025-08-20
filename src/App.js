
import React, { useEffect, useState } from "react";

function App() {
  const [users, setUsers] = useState([]);       // API’dan kelgan userlar
  const [loading, setLoading] = useState(true); // Yuklanish holati
  const [error, setError] = useState(null);     // Xato bo‘lsa
  const [search, setSearch] = useState("");     // Qidiruv uchun state

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        if (!res.ok) throw new Error("Serverda xato!");
        return res.json();
      })
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <h2>⏳ Yuklanmoqda...</h2>;
  if (error) return <h2 style={{ color: "red" }}>Xato: {error}</h2>;

  // Foydalanuvchilarni qidiruv bo‘yicha filtr qilish
  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "20px" }}>
      <h1>User List 👥</h1>

      {/* Qidiruv input */}
      <input
        type="text"
        placeholder="Qidiruv..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "8px",
          height:'5px',
          marginBottom: "20px",
          width: "250px",
          fontSize: "16px",
          
        }}
      />

      {/* Filtrlangan userlar */}
      <ul>
        {filteredUsers.length > 0 ? (
          filteredUsers.map((user) => (
            <li key={user.id}>
              <strong>{user.name}</strong> ({user.email})
            </li>
          ))
        ) : (
          <p>Hech narsa topilmadi ❌</p>
        )}
      </ul>
    </div>
  );
}

export default App;

