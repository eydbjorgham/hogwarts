import * as teacherRepository from "../repositories/teachers.repository.js";
import HTTPError from "../errorhandling/HTTPError.js"
import TeacherDto from "../dtos/teacher.dto.js"

export const getAllTeachers = async (req, res) => {

    const allTeachers = await teacherRepository.getAllTeachers();
    if (allTeachers.length === 0) {
      throw new HTTPError(404, "No teachers found");
      }
    
    res.status(200).json(allTeachers);
};

export const getSingleTeacher = async (req, res) => {

    const id = req.params.id;
    const teacher = await teacherRepository.getTeacherById(id);

    if (teacher) {
      return res.status(200).json(teacher);
    }
    throw new HTTPError(404, "Teacher not found");
}

export const updateTeacher = async (req, res) => {
    const { id } = req.params;

    const teacher = TeacherDto.parse(req.body);

    const updatedTeacher = await teacherRepository.updateTeacher(id, teacher);

    if (!updatedTeacher) {
      throw new HTTPError(404, "Teacher not found");
    }

    res.status(200).json(updatedTeacher);
};

export const createTeacher = async (req, res) => {
    const teacher = TeacherDto.parse(req.body);

    const createdTeacher = await teacherRepository.TeacherDto(teacher);

    res.status(201).json(createdTeacher);
};

export const deleteTeacher = async (req, res) => {
  
    const { id } = req.params;
    const rowCount = await teacherRepository.deleteTeacher(id);

    // if (success) return res.sendStatus(204);

    if (rowCount === 0) {
      throw new HTTPError(404, "Teacher not found");
    }

    res.sendStatus(204);
};