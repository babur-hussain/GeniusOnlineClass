import Branch from '../models/Branch.js';
import logger from '../utils/logger.js';

export const createBranch = async (req, res, next) => {
  try {
    // Only super_admin can reach here (guarded by auth middleware in routes)
    const branch = await Branch.create(req.body);
    logger.info(`New branch created: ${branch.name} (${branch.code})`);
    
    res.status(201).json({ success: true, data: branch });
  } catch (error) {
    next(error);
  }
};

export const getAllBranches = async (req, res, next) => {
  try {
    const { status } = req.query;
    const filter = status ? { status } : {};
    
    const branches = await Branch.find(filter).sort({ createdAt: -1 });
    
    res.status(200).json({ success: true, count: branches.length, data: branches });
  } catch (error) {
    next(error);
  }
};

export const updateBranch = async (req, res, next) => {
  try {
    const branch = await Branch.findByIdAndUpdate(req.params.id, req.body, { 
      new: true, 
      runValidators: true 
    });
    
    if (!branch) {
      return res.status(404).json({ success: false, message: 'Branch not found' });
    }

    res.status(200).json({ success: true, data: branch });
  } catch (error) {
    next(error);
  }
};
