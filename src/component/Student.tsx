export type StudentProps = {
  id: number;
  name: string;
  height?: number;
  registered: boolean;
  favoriteColor?: "red" | "blue" | "orange";
};

type studentItemProps = {
  student: StudentProps;
  onDelete: (id: number) => void;
};
export default function Student({student, onDelete}: studentItemProps) {
  return (
    <div>
      <h1>{student.name}</h1>
      <h1>height: {student.height}</h1>
      <h1>registered: {student.registered ? "registered" : "Not Registered"}</h1>
      <h1>favoriteColor: {student.favoriteColor}</h1>
      <button onClick={() => onDelete(student.id)}>delete</button>
    </div>
  );
}
