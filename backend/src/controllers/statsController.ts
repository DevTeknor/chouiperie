import { Request, Response } from 'express';
import * as statsRepository from '../repositories/statsRepository';

import fs from 'fs';
import path from 'path';

const getFolderSize = (dirPath: string): number => {
  if (!fs.existsSync(dirPath)) return 0;
  
  let size = 0;
  const files = fs.readdirSync(dirPath);

  for (const file of files) {
    const filePath = path.join(dirPath, file);
    const stats = fs.statSync(filePath);

    if (stats.isDirectory()) {
      size += getFolderSize(filePath);
    } else {
      size += stats.size;
    }
  }
  return size;
};

export const getCommunityStats = async (req: Request, res: Response) => {
  try {
    const stats = await statsRepository.getCommunityStats();
    
    // Calculate storage used by documents
    const uploadsDir = path.join(__dirname, '../../uploads/docs');
    const storageUsed = getFolderSize(uploadsDir);

    res.json({
        ...stats,
        storageUsed // in bytes
    });
  } catch (error) {
    console.error('Error in getCommunityStats controller:', error);
    res.status(500).json({ message: 'Error fetching community stats' });
  }
};

export const getUserStats = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.user_id;
        
        const stats = await statsRepository.getUserStats(userId);
        res.json(stats);
    } catch (error) {
        console.error('Error in getUserStats controller:', error);
        res.status(500).json({ message: 'Error fetching user stats' });
    }
};
