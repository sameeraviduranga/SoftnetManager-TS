import type { AuthUser } from "../types/auth.types";

export const hasPermission = (user:AuthUser|null, permission:string):boolean => {
    const userPermissions = Array.isArray(user?.permissions)
        ? user.permissions
        : user?.permissions
          ? [user.permissions]
          : [];

    return userPermissions.includes(permission);
}

export const hasAnyPermission = (user:AuthUser|null, permissions:string[]):boolean => {

    return permissions.some(permission => user?.permissions?.includes(permission));

}

export const hasAllPermissions = (user:AuthUser|null, permissions:string[]):boolean => {
    return permissions.every(permission => user?.permissions?.includes(permission));
}

export const hasRole = (user:AuthUser|null, role:string):boolean => {
     const userRoles = Array.isArray(user?.role)
        ? user.role
        : user?.role
          ? [user.role]
          : [];

    return userRoles.includes(role);
}

export const hasAnyRole = (user:AuthUser|null, roles:string[]):boolean => {
    return roles.some((role) => hasRole(user, role));
}