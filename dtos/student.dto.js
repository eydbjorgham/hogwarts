import * as z from "zod";

const StudentDto = z.object({
    name: z.string().min(1),
    house: z.int(),
    birthday: z.iso.date(),
    schoolYear: z.int().min(1).max(7),
});

export default StudentDto;