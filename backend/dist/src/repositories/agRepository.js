"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.uploadAg = uploadAg;
exports.getAllAg = getAllAg;
exports.getAgById = getAgById;
exports.deleteAgById = deleteAgById;
const db_1 = __importDefault(require("../db"));
async function uploadAg(fileUrl, userId, name) {
    const finalName = name || 'Rapport AG';
    const sql = `
    INSERT INTO ag_reports (name, uploaded_at, user_id, file_url)
    VALUES (?, NOW(), ?, ?)
  `;
    const [result] = await db_1.default.query(sql, [finalName, userId, fileUrl]);
    return result.insertId;
}
async function getAllAg() {
    const query = `
    SELECT ag.report_id, ag.name, ag.file_url, ag.uploaded_at, u.firstname, u.lastname
    FROM ag_reports ag
    JOIN users u ON ag.user_id = u.user_id
    ORDER BY ag.uploaded_at DESC
  `;
    const [result] = await db_1.default.query(query);
    return result;
}
async function getAgById(agId) {
    const query = `
    SELECT ag.report_id, ag.name, ag.file_url, ag.uploaded_at, u.firstname, u.lastname
    FROM ag_reports ag
    JOIN users u ON ag.user_id = u.user_id
    WHERE ag.report_id = ?
  `;
    const [result] = await db_1.default.query(query, [agId]);
    if (result.length === 0) {
        return null;
    }
    return result[0];
}
async function deleteAgById(agId) {
    const query = `
    DELETE FROM ag_reports
    WHERE report_id = ?
  `;
    const [result] = await db_1.default.query(query, [agId]);
    if (result.affectedRows === 0) {
        return null;
    }
    return { message: 'Rapport AG supprimé avec succès' };
}
