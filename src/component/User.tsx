export type UserProps = {
  id: number;
  name: string;
  cgpa: number;
  age: number;
  status: "active" | "inactive";
};

export default function User({ name, cgpa, age, status }: UserProps) {
  return (
    <div>
      <h1>{name}</h1>
      <h1>{cgpa}</h1>
      <h1>{age}</h1>
      <h1>{status}</h1>
    </div>
  );
}
