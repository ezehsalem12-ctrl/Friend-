import { useState } from "react";
import type { StudentProps } from "./component/Student";
import StudentList from "./component/StudentList";
import UserList from "./component/UsersList";
import StudentForm from "./component/Studentform";

const StudentsArray: StudentProps[] = [
  {
    id: 1,
    name: "Miss Ogboete",
    height: 120,
    registered: true,
    favoriteColor: "red",
  },

  {
    id: 2,
    name: "Mr. Frank",
    height: 150,
    registered: false,
    favoriteColor: "blue",
  },

  {
    id: 3,
    name: "Mr. Stanley",
    height: 150,
    registered: true,
    favoriteColor: "orange",
  },
];

export default function App() {
  const [students, setStudents] = useState(StudentsArray);

  function deleteStudent(id: number) {
    setStudents((prev) => prev.filter((student) => student.id !== id));
  }

  return (
    <div>
      <UserList />
      <StudentList students={students} onDelete={deleteStudent} />
      <StudentForm setStudents={setStudents} />
    </div>
  );
}
