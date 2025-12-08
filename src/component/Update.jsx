import React, { useState } from "react";
import { Link, useLoaderData } from "react-router";

const Update = () => {
  const user = useLoaderData();
  
  console.log(user);

  const formhendle = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const updateuser = { name, email };
    console.log(updateuser);
      
    // update user or edit
    fetch(`http://localhost:3000/users/${user._id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updateuser),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.modifiedCount) {
            alert("user update is sucessfully");
           
          
        }
        console.log(data);
      });
  };
  return (
    <div>
      <h1>Edit is user</h1>
      <form onSubmit={formhendle}>
        <input type="text" name="name" id="" defaultValue={user.name} />
        <br />
        <input type="email" name="email" id="" defaultValue={user.email} />
        <br />
        <input type="submit" value="Submit" />
      </form>


      <Link to={'/'}>home</Link>
    </div>
  );
};

export default Update;
