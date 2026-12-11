import { pool } from "../db.js";

export async function getAllTeachers() {
  const result = await pool.query(
    /*sql*/ `SELECT teachers.id, teachers.name, houses.name AS house,
    teachers.employment_start, teachers.currently_active, teachers.deceased
    FROM teachers
    LEFT JOIN houses ON teachers.house_id = houses.id`);
  return result.rows;
}

export async function getTeacherById(id) {
  const one = await pool.query("SELECT * FROM teachers WHERE id = $1", [id]);

  if (one.rowCount === 0) {
    return null;
  } else {
    return one.rows[0];
  }
}

export async function updateTeacher(id, teacher) {
  const result = await pool.query(
    `UPDATE teachers
     SET name = $1, house_id = $2, employment_start = $3, currently_active = $4, deceased = $5
     WHERE id = $6
     RETURNING *`,
    [teacher.name, teacher.house, teacher.employmentStart, teacher.currentlyActive, teacher.deceased, id],
  );
  return result.rows[0] ?? null;
}

export async function createTeacher(teacher) {
  const result = await pool.query(
    `INSERT INTO teachers (name, house_id, employment_start, currently_active, deceased)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *`,
    [teacher.name, teacher.house, teacher.employmentStart, teacher.currentlyActive, teacher.deceased],
  );
  return result.rows[0];
}

export async function deleteTeacher(id) {
  const result = await pool.query("DELETE FROM teachers WHERE id = $1", [id]);
  return result.rowCount;
}
