import { useState } from "react";
import FriendForm from "./component/FriendForm";
import FriendList from "./component/FriendList";

export type FriendType = {
  id: number;
  name: string;
  age: number;
};

export default function App() {
  const [friends, setFriends] = useState<FriendType[]>([]);

  function addFriend(friend: FriendType) {
    // to change state
    setFriends((prev) => [...prev, friend]);
  }

//   function to delete friends
  function deleteFriend(id: number) {
    setFriends((prev) => prev.filter((friend) => friend.id !== id));
  }

  return (
    <div>
      <FriendList friends={friends} onDelete={deleteFriend} />
      <FriendForm onadd={addFriend} />
    </div>
  );
}
