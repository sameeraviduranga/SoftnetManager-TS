import useAuth from "@/core/hooks/useAuth";
import { hasAllPermissions, hasAnyPermission, hasAnyRole, hasPermission, hasRole } from "@/core/authorizations/authorization";

//this is hook
function useAuthorization() {
    const { user } = useAuth();

    const can = (permission:string):boolean => {
        return hasPermission(user, permission);
    }

    const canAny = (permissions:string[]):boolean => {
        return hasAnyPermission(user, permissions);
    }

    const canAll = (permissions:string[]):boolean => {
        return hasAllPermissions(user, permissions);
    }

    const isRole = (role:string):boolean => {
        return hasRole(user, role);
    }

    const isAnyRole = (roles:string[]):boolean => {
        return hasAnyRole(user, roles);
    }

    return {
        can,
        canAny,
        canAll,
        isRole,
        isAnyRole
    }


}

export default useAuthorization;