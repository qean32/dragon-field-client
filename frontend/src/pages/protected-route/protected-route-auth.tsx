import React from 'react'
import { NeedAuth } from '@/pages'
import { useUser } from '@/store'

interface Props {
    children: React.ReactNode
}


export const ProtectedRouteAuth: React.FC<Props> = ({ children }: Props) => {
    const { user } = useUser()

    if (!user) {
        return <NeedAuth />
    }

    return (
        <>
            {children}
        </>
    )
}
