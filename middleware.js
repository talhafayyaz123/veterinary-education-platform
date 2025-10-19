// export const config = { matcher: ['/dashboard/:path*'] }

import { NextResponse } from 'next/server'
import { getToken } from 'next-auth/jwt'

// This function can be marked `async` if using `await` inside
export async function middleware(req) {
	// if (req.url.includes('jobs') || req.url.includes('pets-of-month')) {
	// 	return NextResponse.redirect(new URL('/', req.url))
	// }

	// protecting routes
	if (req.nextUrl.pathname.includes('/dashboard') || req.nextUrl.pathname === '/vt-availability' || req.nextUrl.pathname === '/vt-preferenceS' || req.nextUrl.pathname === '/vt-experience' || req.nextUrl.pathname === '/vt-qualification' || req.nextUrl.pathname === '/vt-about') {
		const token = await getToken({
			req,
			secret: process.env.NEXTAUTH_SECRET
		})

		const url = req.nextUrl.clone()
		url.pathname = '/auth/signin'
		if (!token) return NextResponse.redirect(url)
	}

	return NextResponse.next()
}
