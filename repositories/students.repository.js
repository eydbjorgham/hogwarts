import { pool } from "../db.js";

export async function getAllStudents() {
  const result = await pool.query("SELECT * FROM students");
  return result.rows;
}

export async function getStudentById(id) {
  const one = await pool.query("SELECT * FROM students WHERE id = $1", [id]);

  if (one.rowCount === 0) {
    return null;
  } else {
    return one.rows[0];
  }
}

export async function createStudent(student) {
  const result = await pool.query(
    `INSERT INTO students (name, house_id, birthday, school_year)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
     [student.name, student.house, student.birthday, student.schoolYear]
  );
  return result.rows[0];
}

export async function updateStudent(id, student){
  const result = await pool.query(
    `UPDATE students
     SET name = $1, house_id = $2, birthday = $3, school_year = $4
     WHERE id = $5
     RETURNING *`,
    [student.name, student.house, student.birthday, student.schoolYear, id],
  );
  return result.rows[0] ?? null;
}

export async function deleteStudent(id) {
  const result = await pool.query("DELETE FROM students WHERE id = $1", [id]);
  return result.rowCount;
}
