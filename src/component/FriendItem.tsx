import type { FriendType } from "../App";

export default function FriendItem({ friend }: { friend: FriendType }) {
  return (
    <li>
      {friend.name}-{friend.age}
      <button>remove</button>
    </li>
  );
}
