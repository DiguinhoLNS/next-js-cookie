'use client'

import { useState } from 'react'
import clsx from 'clsx'
import { loginAction } from './actions'

export default function Page() {

    const [message, setMessage] = useState('')

    const handleLogin = async (formData: FormData) => {
        const result = await loginAction(formData)

        setMessage(result.message)
    }

    return(
        <>
            <form className={clsx('flex flex-col gap-2 flex-1 items-center justify-center')} action={handleLogin}>
                <input type="text" name="username" placeholder="Usuário" />
                <input type="password" name="password" placeholder="Senha" />

                <button type="submit">Entrar</button>

                {message && <p>{message}</p>}
            </form>
        </>
    )
}