import { useUser } from '@/store/user'
import React from 'react'

interface Props {
    reverse?: boolean
    children: React.ReactNode
    payload_id: number | null
}


export const ViewAuthor: React.FC<Props> = ({ children, payload_id, reverse = false }: Props) => {
    const { user } = useUser()

    if (!user || !payload_id) {
        return
    }

    if (reverse && payload_id != user?.id) {
        return (
            <>
                {children}
            </>
        )
    }

    if (user && payload_id == user?.id) {
        return (
            <>
                {children}
            </>
        )
    }
}
