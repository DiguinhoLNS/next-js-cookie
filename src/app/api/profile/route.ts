import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'
import env from '@/env'

export async function GET() {

    const cookieStore = await cookies()
    const token = cookieStore.get('token')

    if(!token || token.value !== env.APP_TOKEN){
        return NextResponse.json({ message: 'Acesso negado. Token inválido.' }, { status: 401 })
    }

    return NextResponse.json({
        message: 'Dados do perfil obtidos com sucesso!',
        data: {
            name: 'Foo Bar',
            email: 'foo.bar@mail.com'
        }
    })
}