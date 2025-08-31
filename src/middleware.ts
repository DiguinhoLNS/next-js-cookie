import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import env from './env'

export async function middleware(request: NextRequest) {

    const token = request.cookies.get('token')
    const protectedRoutes = ['/profile']

    const isProtectedRoute = protectedRoutes.includes(request.nextUrl.pathname)

    if(isProtectedRoute){
        if(!token || token.value !== env.APP_TOKEN){
            const loginUrl = new URL('/login', request.url)
            
            return NextResponse.redirect(loginUrl)
        }
    }

    if(request.nextUrl.pathname === '/login' && token){
        const homeUrl = new URL('/', request.url)

        return NextResponse.redirect(homeUrl)
    }

    return NextResponse.next()
}

export const config = {
    matcher: [
        '/profile',
        '/login',
    ],
}