import React, { useState } from "react";
import type { FriendType } from "../App";

type FriendFormProps = {
  onadd: (friend: FriendType) => void;
};

export default function FriendForm({ onadd }: FriendFormProps) {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [showError, setShowError] = useState(false);

  //  A function that will submit the form
  function handleSumbit(e: React.FormEvent) {
    // prevent default prevent the page while submitting
    e.preventDefault();

    // input validation if the input are not filled
    if (name.trim() === "" || age.trim() === "") {
      setShowError(true);
      return;
    }

    // creating a newFriend object with the following prop.
    const newFriend: FriendType = {
      id: Date.now(),
      name: name,
      age: Number(age),
    };

    // call the function to add new friend
    onadd(newFriend);

    // empty the name input after typing
    setName("");
    setAge("");
  }

  return (
    <div>
      <h3>Friends Form</h3>
      <form onSubmit={handleSumbit}>
        <label>
          Name:
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>
        <label>
          Age:
          <input
            type="text"
            placeholder="Enter your age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />
        </label>
        {showError && <p>fill all fields</p>}

        <button>Add Friend</button>
      </form>
    </div>
  );
}
