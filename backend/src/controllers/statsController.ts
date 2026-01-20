import { Request, Response } from 'express';
import * as statsRepository from '../repositories/statsRepository';

export const getCommunityStats = async (req: Request, res: Response) => {
  try {
    const stats = await statsRepository.getCommunityStats();
    res.json(stats);
  } catch (error) {
    console.error('Error in getCommunityStats controller:', error);
    res.status(500).json({ message: 'Error fetching community stats' });
  }
};
