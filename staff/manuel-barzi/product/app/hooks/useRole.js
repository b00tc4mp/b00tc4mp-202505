import { useState, useEffect } from 'react'

import { useContext } from '../hooks'

import { logic } from '../logic'

export const useRole = () => {
    const { alert } = useContext()

    const [role, setRole] = useState(null)

    useEffect(() => {
        try {
            const role = logic.getUserRole()

            setRole(role)
        } catch (error) {
            console.error(error)

            alert(error.message)
        }
    }, [])

    return role
}