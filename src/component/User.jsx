import { use, useState } from "react";
import { Link } from "react-router";

const User = ({ userpromise }) => {
  const userpromisedata = use(userpromise);
  const [users, setusers] = useState(userpromisedata);
  // console.log(users)
  // console.log(userpromisedata)

  // hendle form------
  const formhendle = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    console.log(name, email);
    const newusers = { name, email };

    // sand data to sarver---
    fetch("http://localhost:3000/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newusers),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        if (data.insertedId) {
          newusers._id = data.insertedId;
          setusers([...users, newusers]);
          alert("user added sucessfully");
        }
      });
  };
  // hendle delete -----
  const hendledelete = (id) => {
    console.log(id);
    fetch(`http://localhost:3000/users/${id}`, {
      method: "DELETE",
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("delete data", data);
        if (data.deletedCount) {
          alert("user has deleted sucssfully");
          const remining = users.filter((user) => user._id !== id);
          setusers(remining);
        }
      });
  };
  return (
    <div>
      <h1>totall user:{users.length}</h1>
      <div>
        <form onSubmit={formhendle}>
          <input type="text" name="name" id="" />
          <br />
          <input type="email" name="email" id="" />
          <br />
          <input type="submit" value="ADD USER" />
        </form>

        <div>
          {users.map((user) => (
            <p key={user._id}>
              name: {user.name}
              <Link to={`/user/${user._id}`}>Details</Link>
              <button onClick={() => hendledelete(user._id)}>x</button>
              <Link to={`/update/${user._id}`}>edit</Link>
            </p>
          ))}
        </div>
      </div>
    </div>
  );
};

export default User;
