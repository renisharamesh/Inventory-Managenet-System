const express = require("express");

const {
    getUsers,
    createUser,
    updateUserRole,
    toggleUserStatus,
    deleteUser
} = require("../controllers/userController");

const {
    protect,
    authorizeRoles
} = require("../middleware/authMiddleware");

const router = express.Router();

router.use(
    protect,
    authorizeRoles("Admin")
);

router.get(
    "/",
    getUsers
);

router.post(
    "/",
    createUser
);

router.put(
    "/:id/role",
    updateUserRole
);

router.put(
    "/:id/status",
    toggleUserStatus
);

router.delete(
    "/:id",
    deleteUser
);

module.exports = router;