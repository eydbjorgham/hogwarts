import * as z from "zod";

//Clause hjálpt til at gera hesa kotuna
const today = () => new Date().toISOString().slice(0, 10);

const TeacherDto = z.object({
//   id: z.int().min(0),
  name: z.string(),
  house: z.int().nullable(),
  employmentStart: z.iso.date().nullable(),
  currentlyActive: z.boolean(),
  deceased: z.boolean(),
}).refine( //Claude hjálpt til at gera hesa kotuna
  (teacher) =>
    !teacher.currentlyActive ||
    (teacher.employmentStart !== null && teacher.employmentStart <= today()),
  {
    message: "A teacher cannot be active before their employment start date",
    path: ["currentlyActive"],
  }
);

export default TeacherDto;