import db from '../db';
import { OkPacket, AgReport } from '../types';

export interface AgReportWithUser extends AgReport {
    firstname: string;
    lastname?: string;
}

export async function uploadAg(fileUrl: string, userId: number, name?: string): Promise<number> {
    const finalName = name || 'Rapport AG';
    
    const sql = `
    INSERT INTO ag_reports (name, uploaded_at, user_id, file_url)
    VALUES (?, NOW(), ?, ?)
  `;
    const [result] = await db.query<OkPacket>(sql, [finalName, userId, fileUrl]);
    return result.insertId;
}

export async function getAllAg(): Promise<AgReportWithUser[]> {
    const query = `
    SELECT ag.report_id, ag.name, ag.file_url, ag.uploaded_at, u.firstname, u.lastname
    FROM ag_reports ag
    JOIN users u ON ag.user_id = u.user_id
    ORDER BY ag.uploaded_at DESC
  `;

    const [result] = await db.query<AgReportWithUser[]>(query);
    return result;
}

export async function getAgById(agId: number): Promise<AgReportWithUser | null> {
    const query = `
    SELECT ag.report_id, ag.name, ag.file_url, ag.uploaded_at, u.firstname, u.lastname
    FROM ag_reports ag
    JOIN users u ON ag.user_id = u.user_id
    WHERE ag.report_id = ?
  `;

    const [result] = await db.query<AgReportWithUser[]>(query, [agId]);
    if (result.length === 0) {
        return null;
    }
    return result[0];
}

export async function deleteAgById(agId: number): Promise<{ message: string } | null> {
    const query = `
    DELETE FROM ag_reports
    WHERE report_id = ?
  `;

    const [result] = await db.query<OkPacket>(query, [agId]);
    if (result.affectedRows === 0) {
        return null;
    }
    return { message: 'Rapport AG supprimé avec succès' };
}
