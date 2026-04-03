import type { FriendType } from "../App";
import FriendItem from "./FriendItem";

export default function FriendList({ friends }: { friends: FriendType[] }) {
  return (
    <div>
      <h3>Friend list</h3>
      {friends.length > 0 ? (
        <ul>
          {friends.map((friend) => (
            <FriendItem key={friend.id} friend={friend} />
          ))}
        </ul>
      ) : (
        <p>There is no friends</p>
      )}
    </div>
  );
}
