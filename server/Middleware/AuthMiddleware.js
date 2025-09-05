const jwt = require('jsonwebtoken');
const db = require('../Config/db');
require('dotenv').config();

// --- New Lead CRM Authentication Middleware --- \\
const authenticate = async (req, res, next) => {
    try {
        let token;
        
        // Check for token in different places
        if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
            token = req.headers.authorization.replace('Bearer ', '');
        } else if (req.cookies && req.cookies.authToken) {
            token = req.cookies.authToken;
        } else if (req.headers.token) {
            token = req.headers.token;
        }
        
        if (!token) {
            return res.status(401).json({
                success: false,
                message: 'Access denied. No token provided.'
            });
        }
        
        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback-secret-key');
            
            // Verify user still exists and is active
            const [users] = await db.execute(
                'SELECT id, uuid, role, name, email, is_active FROM users WHERE id = ? AND deleted_at IS NULL',
                [decoded.userId]
            );
            
            if (users.length === 0) {
                return res.status(401).json({
                    success: false,
                    message: 'User not found or account deleted'
                });
            }
            
            const user = users[0];
            
            if (!user.is_active) {
                return res.status(403).json({
                    success: false,
                    message: 'Account is deactivated'
                });
            }
            
            // Get user permissions from roles table
            const [roles] = await db.execute(
                'SELECT permissions FROM roles WHERE name = ?',
                [user.role === 'ADMIN' ? 'Admin' : user.role === 'TL' ? 'Team Leader' : 'Executive']
            );
            
            const permissions = roles.length > 0 ? roles[0].permissions : {};
            
            // Attach user info to request
            req.user = {
                userId: user.id,
                uuid: user.uuid,
                name: user.name,
                email: user.email,
                role: user.role,
                permissions: permissions
            };
            
            next();
            
        } catch (jwtError) {
            return res.status(401).json({
                success: false,
                message: 'Invalid or expired token'
            });
        }
        
    } catch (error) {
        console.error('Authentication middleware error:', error);
        return res.status(500).json({
            success: false,
            message: 'Internal server error during authentication'
        });
    }
};

// --- Role-Based Access Control --- \\
const requireRole = (...allowedRoles) => {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: 'Authentication required'
            });
        }
        
        if (allowedRoles.includes(req.user.role)) {
            next();
        } else {
            return res.status(403).json({
                success: false,
                message: `Access denied. Required roles: ${allowedRoles.join(', ')}`
            });
        }
    };
};

// --- Permission-Based Access Control --- \\
const requirePermission = (permission) => {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: 'Authentication required'
            });
        }
        
        const userPermissions = req.user.permissions || {};
        
        if (userPermissions[permission] === true) {
            next();
        } else {
            return res.status(403).json({
                success: false,
                message: `Access denied. Required permission: ${permission}`
            });
        }
    };
};

// --- Admin Only Access --- \\
const adminOnly = (req, res, next) => {
    if (!req.user) {
        return res.status(401).json({
            success: false,
            message: 'Authentication required'
        });
    }
    
    if (req.user.role === 'ADMIN') {
        next();
    } else {
        return res.status(403).json({
            success: false,
            message: 'Admin access required'
        });
    }
};

// --- Team Leader Only Access --- \\
const teamLeaderOnly = (req, res, next) => {
    if (!req.user) {
        return res.status(401).json({
            success: false,
            message: 'Authentication required'
        });
    }
    
    if (req.user.role === 'TL') {
        next();
    } else {
        return res.status(403).json({
            success: false,
            message: 'Team Leader access required'
        });
    }
};

// --- Executive Only Access --- \\
const executiveOnly = (req, res, next) => {
    if (!req.user) {
        return res.status(401).json({
            success: false,
            message: 'Authentication required'
        });
    }
    
    if (req.user.role === 'EXEC') {
        next();
    } else {
        return res.status(403).json({
            success: false,
            message: 'Executive access required'
        });
    }
};

// --- Team Leader or Admin Access --- \\
const tlOrAdmin = (req, res, next) => {
    if (!req.user) {
        return res.status(401).json({
            success: false,
            message: 'Authentication required'
        });
    }
    
    if (req.user.role === 'TL' || req.user.role === 'ADMIN') {
        next();
    } else {
        return res.status(403).json({
            success: false,
            message: 'Team Leader or Admin access required'
        });
    }
};

// Export new middleware
module.exports = {
    authenticate,
    requireRole,
    requirePermission,
    adminOnly,
    teamLeaderOnly,
    executiveOnly,
    tlOrAdmin,
    // Legacy middleware
    Login: (req, res, next) => {
        next()
    },
    Auth: (req, res, next) => {
        var token = req.headers.authorization?.replace('Bearer ', '') || req.headers.token;
        
        if (token === null || token === "" || !token) { 
            return res.json({ success: false, message: "Token should not be null" }) 
        };
        
        jwt.verify(token, process.env.TOKEN_SECRET, (err, decoded) => {
            if (err) {
                return res.json({ success: false, message: "This token has been expired." })
            } else {
                req.decoded = decoded;
                next();
            }
        });
    },
    RequireRole: (allowedRoles) => {
        return (req, res, next) => {
            if (!req.decoded) {
                return res.status(401).json({ success: false, message: "Authentication required" });
            }
            
            const userRole = req.decoded.role;
            
            if (allowedRoles.includes(userRole) || userRole === 'System Admin') {
                next();
            } else {
                return res.status(403).json({ 
                    success: false, 
                    message: "Insufficient permissions. Required roles: " + allowedRoles.join(', ')
                });
            }
        };
    },
    RequirePermission: (permission) => {
        return (req, res, next) => {
            if (!req.decoded) {
                return res.status(401).json({ success: false, message: "Authentication required" });
            }
            
            const userPermissions = req.decoded.permissions || {};
            
            if (userPermissions[permission] === true || req.decoded.role === 'System Admin') {
                next();
            } else {
                return res.status(403).json({ 
                    success: false, 
                    message: `Insufficient permissions. Required permission: ${permission}`
                });
            }
        };
    },
    LegacyAuth: (req, res, next) => {
        var token = req.headers.token;
        if (token === null || token === "" || !token) { 
            return res.json({ success: false, message: "Token should not be null" }) 
        };
        
        jwt.verify(token, process.env.TOKEN_SECRET, (err, decoded) => {
            if (err) {
                return res.json({ success: false, message: "This token has been expired." })
            } else {
                req.decoded = decoded
                next();
            }
        });
    }
};