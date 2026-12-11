import * as studentRepository from "../repositories/students.repository.js";
import HTTPError from "../errorhandling/HTTPError.js";
import StudentDto from "../dtos/student.dto.js";

export const getAllStudents = async (req, res, next) => {

    const allStudents = await studentRepository.getAllStudents();
    res.json(allStudents);
    if (allStudents.length === 0) {
      throw new HTTPError(404, "No students found")
      }

    res.status(200).json(allStudents);
};

export async function getSingleStudent(req, res, next) {

    const id = req.params.id;
    const student = await studentRepository.getStudentById(id);

    if (student) {
      return res.status(200).json(student);
    } 
    throw new HTTPError(404, "Student not found");
}

export const createStudent = async (req, res) => {
  const student = StudentDto.parse(req.body);

  const createdStudent = await studentRepository.createStudent(student);

  res.status(201).json(createdStudent);
};


export const updateStudent = async (req, res) => {
  const id = req.params.id;
  const student = StudentDto.parse(req.body);

  const updatedStudent = await studentRepository.updateStudent(id, student);

  if (!updatedStudent) {
    throw new HTTPError(404, "Student not found");
  }
  res.status(200).json(updatedStudent);
};


export const deleteStudent = async (req, res, next) => {
    const { id } = req.params;
    const rowCount = await studentRepository.deleteStudent(id);

    if (rowCount === 0) {
      throw new HTTPError(404, "Student not found");
    }

    res.sendStatus(204);
};
