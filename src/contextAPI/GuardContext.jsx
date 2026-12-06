
import { createContext, useState } from 'react'

export const routeGuardContext = createContext()

function GuardContext({ children }) {

    const [role, setRole] = useState(
        sessionStorage.getItem('role') || ''
    )

    const [authorised, setAuthorised] = useState(
        !!sessionStorage.getItem('token')
    )

    return (
        <routeGuardContext.Provider
            value={{ role, setRole, authorised, setAuthorised }}
        >
            {children}
        </routeGuardContext.Provider>
    )
}

export default GuardContext
