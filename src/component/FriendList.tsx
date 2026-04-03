import type { FriendType } from "../App";
import FriendItem from "./FriendItem";

type FriendListProps = {
  onDelete: (id: number) => void;
  friends: FriendType[];
};

export default function FriendList({ friends, onDelete }: FriendListProps) {
  return (
    <div>
      <h3>Friend list</h3>
      {friends.length > 0 ? (
        <ul>
          {friends.map((friend) => (
            <FriendItem key={friend.id} friend={friend} onDelete={onDelete} />
          ))}
        </ul>
      ) : (
        <p>There is no friends</p>
      )}
    </div>
  );
}
