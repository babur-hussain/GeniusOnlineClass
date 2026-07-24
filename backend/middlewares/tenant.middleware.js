import logger from '../utils/logger.js';

/**
 * Tenant Isolation Middleware
 * Enforces multi-branch security by automatically injecting the logged-in 
 * user's branchId into database query parameters and body payloads.
 * Super Admins bypass this restriction and can query across all branches.
 */
export const enforceTenantIsolation = (req, res, next) => {
  try {
    if (!req.user) {
      return res.status(401).json({ success: false, message: 'Authentication required' });
    }

    const { role, branchId } = req.user;

    // Super Admins have global visibility. They can optionally filter by branchId passed in query
    if (role === 'super_admin') {
      return next();
    }

    // For all other roles (branch_admin, faculty, student), enforce their specific branchId
    if (!branchId) {
      logger.error(`User ${req.user.id} has no branchId assigned but is not a super_admin`);
      return res.status(403).json({ success: false, message: 'Invalid tenant configuration' });
    }

    // 1. Force branchId into GET queries to restrict read access
    if (req.method === 'GET') {
      req.query.branchId = branchId;
    }

    // 2. Force branchId into POST/PUT/PATCH body to prevent creating/updating data outside their branch
    if (['POST', 'PUT', 'PATCH'].includes(req.method)) {
      if (req.body.branchId && req.body.branchId !== branchId.toString()) {
        logger.warn(`User ${req.user.id} attempted cross-tenant write to branch ${req.body.branchId}`);
      }
      req.body.branchId = branchId;
    }

    next();
  } catch (error) {
    logger.error(`Tenant Middleware Error: ${error.message}`);
    res.status(500).json({ success: false, message: 'Internal Server Error enforcing tenant isolation' });
  }
};
