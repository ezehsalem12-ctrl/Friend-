import type { UserProps } from "./User";
import User from "./User";

const Users: UserProps[] = [
  { id: 1, name: "Uzoamaka", cgpa: 3.5, age: 30, status: "active" },
];

export default function UserList() {
  return (
    <ul>
      {Users.map((user) => (
        <User key={user.id} {...user} />
      ))}
    </ul>
  );
}
