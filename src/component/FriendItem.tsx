import type { FriendType } from "../App";

export type FriendItemProps = {
  onDelete: (id: number) => void;
  friend: FriendType;
};

export default function FriendItem({ friend, onDelete }: FriendItemProps) {
  return (
    <li>
      {friend.name}-{friend.age}
      <button onClick={() => onDelete(friend.id)}>Remove</button>
    </li>
  );
}
