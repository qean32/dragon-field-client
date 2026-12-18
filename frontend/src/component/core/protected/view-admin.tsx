import { useUser } from '@/store/user';
import React from 'react'

interface Props {
    children: React.ReactNode
}


export const ViewAdmin: React.FC<Props> = ({ children }: Props) => {
    const { user } = useUser()

    if (!user) {
        return
    }

    // need set admin
    if (user.role == "user") {
        return (
            <>
                {children}
            </>
        )
    }
}
