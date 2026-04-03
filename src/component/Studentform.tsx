import { useState, type Dispatch, type SetStateAction } from "react";
import type { StudentProps } from "./Student";

type StudentFormProps = {
  setStudents: Dispatch<SetStateAction<StudentProps[]>>;
};
export default function StudentForm({ setStudents }: StudentFormProps) {
  const [name, setName] = useState("");
  const [height, setHeight] = useState(0);

  const handleSumbit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const newStudent: StudentProps = {
      id: Date.now(),
      name: name,
      height: height,
      favoriteColor: "red",
      registered: false,
    };
    setStudents((prev) => [...prev, newStudent]);
  };

  return (
    <div>
      <form onSubmit={handleSumbit}>
        <label>
          Name:
          <input
            type="text"
            placeholder="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>
        <label>
          Height:
          <input
            type="number"
            placeholder="Enter height in cm"
            value={height}
            onChange={(e) => setHeight(+e.target.value)}
          />
        </label>

        <button type="submit">add student</button>
      </form>
    </div>
  );
}
