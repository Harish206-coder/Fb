import { useState } from "react";
import "./Account.css";

export const Account = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [users, setUsers] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const add = (e) => {
    e.preventDefault();
    if (!email || !password) return;

    if (editIndex !== null) {
      const updatedUsers = [...users];
      updatedUsers[editIndex] = { email, password };
      setUsers(updatedUsers);
      setEditIndex(null);
    } else {
      setUsers([...users, { email, password }]);
    }

    setEmail("");
    setPassword("");
  };

  const editUser = (index) => {
    setEmail(users[index].email);
    setPassword(users[index].password);
    setEditIndex(index);
  };

  const deleteUser = (index) => {
    setUsers(users.filter((_, i) => i !== index));
  };

  return (
    <div className="account">
      <h2>My Profile</h2>

     
      <form onSubmit={add} className="form">
        <input
          type="text"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">
          {editIndex !== null ? "Update Profile" : "Create Profile"}
        </button>
      </form>
      {users.map((user, index) => (
        <div className="profile-card" key={index}>
          <img
            src="https://cdn-icons-png.flaticon.com/512/10401/10401037.png"
            alt="profile"
          />

          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Password:</strong> {user.password}</p>

          <div className="actions">
            <button onClick={() => editUser(index)}>Edit</button>
            <button onClick={() => deleteUser(index)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
};
