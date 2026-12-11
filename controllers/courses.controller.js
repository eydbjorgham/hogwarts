import * as courseRepository from "../repositories/courses.repository.js";
import HTTPError from "../errorhandling/HTTPError.js";
import CourseDto from "../dtos/course.dto.js";


export const getAllCourses = async (req, res) => {
  const allCourses = await courseRepository.getAllCourses();

  res.json(allCourses);
  if (allCourses.length === 0) {
    throw new HTTPError(404, "No courses found");
  }

  res.status(200).json(allCourses);
};

export async function getSingleCourse(req, res) {
  const id = req.params.id;
  const course = await courseRepository.getCourseById(id);

  if (!course) {
    throw new HTTPError(404, "Course not found");
  }
  res.status(200).json(course);
}

export const createCourse = async (req, res) => {
  const course = CourseDto.parse(req.body)

  const createdCourse = await courseRepository.createCourse(course);

  res.status(201).json(createdCourse);
};

export const updateCourse = async (req, res, next) => {
  const { id } = req.params;
  const course = CourseDto.parse(req.body);

  const updatedCourse = await courseRepository.updateCourse(id, course);

  if (!updatedCourse) {
    throw new HTTPError(404, "Course not found");
  }

  res.status(200).json(updatedCourse);
};

export const deleteCourse = async (req, res) => {
  const { id } = req.params;
  const rowCount = await courseRepository.deleteCourse(id);

  if (rowCount === 0) {
    throw new HTTPError(404, "Course not found");
  }

  res.sendStatus(204);
};

export const addStudentToCourse = async (req, res, next) => {
  const { courseId, studentId } = req.params;

  if (!courseId || !studentId) {
    throw new HTTPError(400, "Missing required parameters: courseId and studentId");
  }

  await courseRepository.addStudentToCourse(courseId, studentId);
  res.status(201).json({ message: "Student added to course" });
};

export const removeStudentFromCourse = async (req, res, next) => {
  const { courseId, studentId } = req.params;
  const rowCount = await courseRepository.removeStudentFromCourse(courseId, studentId);

  // má gera eina 'góða' afturmelding til um tað eydnast at remova ein student!!

  if (rowCount === 0) {
    throw new HTTPError(404, "Student not found in course");
  }

  const alreadyEnrolled = await courseRepository.isStudentEnrolled(courseId, studentId);
  if (alreadyEnrolled) {
    throw new HTTPError(409, "Student is already enrolled in this course");
  }

  res.sendStatus(201).json({
    message: "Student added to course",
    courseId: Number(courseId),
    studentId: Number(studentId),
  });
};

export const updateCourseTeacher = async (req, res, next) => {
  const { courseId } = req.params;
  const { teacherId } = req.body;

  if (!teacherId) {
    throw new HTTPError(400, "Missing required field: teacherId");
  }

  const rowCount = await courseRepository.updateCourseTeacher(courseId, teacherId);

  if (rowCount === 0) {
    throw new HTTPError(404, "Course not found");
  }
  res.status(200).json({ message: "Teacher updated" });
};
