import * as z from 'zod';

const CourseDto = z.object({
    name: z.string().min(1),
    teacher: z.int(),
    type: z.enum(["core", "elective", "extra-curricular"]),
    level: z.enum(["OWL", "NEWT"]),
    schoolYear: z.int().min(1).max(7),
});

export default CourseDto;