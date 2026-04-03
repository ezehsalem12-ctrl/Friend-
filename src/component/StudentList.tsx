import Student, { type StudentProps } from "./Student";

type StudentListProps = {
  onDelete: (id: number) => void;
  students: StudentProps[];
};

export default function StudentList({ students, onDelete }: StudentListProps) {
  return (
    <ul>
      {students.map((student) => (
        <Student key={student.id} student={student} onDelete={onDelete} />
      ))}
    </ul>
  );
}
