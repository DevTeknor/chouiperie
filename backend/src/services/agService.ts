import * as agRepository from '../repositories/agRepository';
import { AgReportWithUser } from '../repositories/agRepository';

export async function uploadAg(fileUrl: string, userId: number, name?: string): Promise<number> {
    return await agRepository.uploadAg(fileUrl, userId, name);
}

export async function getAllAg(): Promise<AgReportWithUser[]> {
    return await agRepository.getAllAg();
}

export async function getAgById(agId: number): Promise<AgReportWithUser | null> {
    return await agRepository.getAgById(agId);
}

export async function deleteAgById(agId: number): Promise<{ message: string } | null> {
    return await agRepository.deleteAgById(agId);
}
