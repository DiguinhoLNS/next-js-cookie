'use client'

import { useState, useEffect } from 'react'
import clsx from 'clsx'
import LogoutButton from '@/components/LogoutButton'

interface IProfile {
    name: string
    email: string
}

export default function Page() {
    const [profileData, setProfileData] = useState<IProfile | null>(null)
    const [message, setMessage] = useState('Carregando...')

    const fetchProfileData = async () => {
        try {
            const response = await fetch('/api/profile')

            if(!response.ok){
                const errorData = await response.json()

                setMessage(errorData.message)

                return
            }

            const data = await response.json()

            setProfileData(data.data)
            setMessage(data.message)
        }catch(error){
            console.error('Erro ao buscar perfil:', error)

            setMessage('Erro ao carregar os dados.')
        }
    }

    useEffect(() => {
        fetchProfileData()
    }, [])

    return (
        <>
            <div className={clsx('flex flex-col gap-2 flex-1')}>
                <h1>Página de Perfil</h1>

                {profileData ? (
                    <div>
                        <p>Nome: {profileData.name}</p>
                        <p>Email: {profileData.email}</p>
                    </div>
                ) : (
                    <p>{message}</p>
                )}

                <LogoutButton />
            </div>
        </>
    );
}