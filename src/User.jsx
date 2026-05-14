import { useEffect, useState } from "react";
export default function User() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading === true) {
    return (
      <p className="mt-10 text-center text-gray-500">กำลังโหลดข้อมูล</p>
    );
  }

  return (
    <div className="max-w-3xl mx-auto mt-10">
      <h1 className="mb-6 text-3xl font-bold text-center">รายชื่อผู้ใช้งาน</h1>
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {users.map((user) => (
          <li
            key={user.id}
            className="p-4 transition border rounded-lg shadow hover:bg-gray-50"
          >
            <h2 className="text-xl font-semibold">{user.name}</h2>
            <p className="text-gray-600">{user.email}</p>
            <p className="text-sm text-gray-500">{user.phone}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}