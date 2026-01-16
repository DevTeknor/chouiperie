"use strict";
const db = require('../db');
async function uploadAg(fileUrl, userId) {
    const sql = `
    INSERT INTO ag_reports (uploaded_at, user_id, file_url)
    VALUES (NOW(), ?, ?)
  `;
    try {
        const [result] = await db.query(sql, [userId, fileUrl]);
        return result.insertId;
    }
    catch (error) {
        console.error('Erreur uploadAg:', error);
        throw error;
    }
}
async function getAllAg() {
    const query = `
    SELECT ag.report_id, ag.name, ag.file_url, ag.uploaded_at, u.firstname, u.lastname
    FROM ag_reports ag
    JOIN users u ON ag.user_id = u.user_id
    ORDER BY ag.uploaded_at DESC
  `;
    try {
        const [result] = await db.query(query);
        return result;
    }
    catch (error) {
        console.error('Erreur getAllAg:', error);
        throw error;
    }
}
async function getAgById(agId) {
    const query = `
    SELECT ag.report_id, ag.name, ag.file_url, ag.uploaded_at, u.firstname, u.lastname
    FROM ag_reports ag
    JOIN users u ON ag.user_id = u.user_id
    WHERE ag.report_id = ?
  `;
    try {
        const [result] = await db.query(query, [agId]);
        if (result.length === 0) {
            return null;
        }
        return result[0];
    }
    catch (error) {
        console.error('Erreur getAgById:', error);
        throw error;
    }
}
async function deleteAgById(agId) {
    const query = `
    DELETE FROM ag_reports
    WHERE report_id = ?
  `;
    try {
        const [result] = await db.query(query, [agId]);
        if (result.affectedRows === 0) {
            return null;
        }
        return { message: 'Rapport AG supprimé avec succès' };
    }
    catch (error) {
        console.error('Erreur deleteAgById:', error);
        throw error;
    }
}
module.exports = { uploadAg, getAllAg, getAgById, deleteAgById };
