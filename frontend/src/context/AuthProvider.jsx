import { useState } from "react";
import AuthContext from "./auth-context";

const validRoles = ["user", "partner"];

function AuthProvider({ children }) {
    const [role, setRole] = useState(() => {
        const savedRole = localStorage.getItem("authRole");
        return validRoles.includes(savedRole) ? savedRole : null;
    });
    const [sessionRevision, setSessionRevision] = useState(0);

    const setAuthenticatedRole = (authenticatedRole) => {
        if (!validRoles.includes(authenticatedRole)) {
            return;
        }

        localStorage.setItem("authRole", authenticatedRole);
        setRole(authenticatedRole);
        setSessionRevision((revision) => revision + 1);
    };

    const clearAuthentication = () => {
        localStorage.removeItem("authRole");
        setRole(null);
        setSessionRevision((revision) => revision + 1);
    };

    return (
        <AuthContext.Provider
            value={{
                isAuthenticated: Boolean(role),
                role,
                sessionRevision,
                setAuthenticatedRole,
                clearAuthentication
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export default AuthProvider;
