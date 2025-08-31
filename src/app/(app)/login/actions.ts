'use server'

import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

export async function loginAction(formData: FormData) {
    const username = formData.get('username')
    const password = formData.get('password')

    if (username === 'foo' && password === 'bar') {
        const token = '123456789';

        (await cookies()).set('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 60 * 60 * 24,
            path: '/',
        })

        redirect('/profile');
    }

    return { message: 'Credenciais inválidas' }

}

export async function logoutAction() {
    (await cookies()).delete('token');

    redirect('/login')
}