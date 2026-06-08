const PERMISSIONS = {
    DASHBOARD: "dashboard",
    USERS: "users",
    REPORTS: "reports",
    SETTINGS: "settings",
};

export const ROLE_PERMISSIONS = {
    admin: [
        PERMISSIONS.DASHBOARD,
        PERMISSIONS.USERS,
        PERMISSIONS.REPORTS,
        PERMISSIONS.SETTINGS,
    ],
    manager: [
        PERMISSIONS.DASHBOARD,
        PERMISSIONS.REPORTS,
    ],
    employee: [
        PERMISSIONS.DASHBOARD,
    ],
};