import NextAuth from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import GoogleProvider from 'next-auth/providers/google'
import FacebookProvider from 'next-auth/providers/facebook'
import LinkedInProvider from 'next-auth/providers/linkedin'
import { baseApiUrl } from '../../../utils/config'

export const authOptions = {
	session: {
		strategy: 'jwt'
	},
	// Configure one or more authentication providers
	providers: [
		CredentialsProvider({
			credentials: {},
			async authorize(credentials, req) {
				const { email, password } = credentials
				// You need to provide your own logic here that takes the credentials
				// submitted and returns either a object representing a user or value
				// that is false/null if the credentials are invalid.
				// e.g. return { id: 1, name: 'J Smith', email: 'jsmith@example.com' }
				// You can also use the `req` object to obtain additional parameters
				// (i.e., the request IP address)

				const data = {
					email: email,
					password: password,
					type: 'vetandtech'
				}

				// const res = await axios.post(`${baseApiUrl}/login`, data)

				const res = await fetch(`${baseApiUrl}/login`, {
					method: 'POST',
					body: JSON.stringify(data),
					headers: { 'Content-Type': 'application/json' }
				}).then((resp) => resp.json())

				const user = await res?.user
				// const error = (await res?.error?.allow) === true ? res?.error?.allow : res?.error?.message
				const error = res?.error?.message

				// If no error and we have user data, return it
				if (user) {
					//return { user: user,token_expires_at: res?.expire_at,token: res?.token }
					return { user: user, token_expires_at: res?.expire_at, refresh_token: res?.refresh_token, token: res?.token }
				} else {
					// Return an object that will pass error information through to the client-side.
					throw new Error(error)
				}
				// Return null if user data could not be retrieved
				// return null
			}
		}),
		GoogleProvider({
			clientId: process.env.GOOGLE_CLIENT_ID,
			clientSecret: process.env.GOOGLE_CLIENT_SECRET
		}),

		FacebookProvider({
			clientId: process.env.FACEBOOK_CLIENT_ID,
			clientSecret: process.env.FACEBOOK_CLIENT_SECRET
		}),

		LinkedInProvider({
			clientId: process.env.LINKEDIN_CLIENT_ID,
			clientSecret: process.env.LINKEDIN_CLIENT_SECRET
		})

		// ...add more providers here
	],

	pages: {
		signIn: '/auth/signin'
	},
	secret: process.env.NEXTAUTH_SECRET,

	// callbacks: {
	// 	async jwt({ token, account }) {
	// 		// Persist the OAuth access_token to the token right after signin
	// 		if (account) {
	// 			token.accessToken = account.access_token
	// 		}
	// 		return token
	// 	},
	// 	async session({ session, token, user }) {
	// 		// Send properties to the client, like an access_token from a provider.
	// 		session = {
	// 			...session,
	// 			user: {
	// 				...session.user,
	// 				id: token?.sub
	// 			}
	// 		}
	// 		return session
	// 	}
	// }

	callbacks: {
		async jwt({ token, user , trigger, session}) {
			if (user?.token_expires_at) {
				token.token_expires_at = user?.token_expires_at
				token.refresh_token = user?.refresh_token
				token.accessToken = user?.token
			}
			 if (trigger === 'update' && session) {
				console.log("JWT UPDATE TRIGGERED", session);
                token = { ...token, ...session }
            }
			return { ...token, ...user }
		},
		async session({ session,token }) {
			if (token.token_expires_at) {
				const expiresAt = new Date(token.token_expires_at)
				const date = new Date()
				// console.log('date= ',new Date());
				// console.log('expiresAt= ',expiresAt);
				const diffMilliseconds = expiresAt - date
				const diffMinutes = diffMilliseconds / (1000 * 60)
				const diffSeconds = diffMilliseconds / 1000

				console.log(`Time until expiration: ${diffMinutes} minutes`)
				if (date > expiresAt) {
					return null
					 /* console.log('refresh_token')
					 console.log(token.refresh_token)
					console.log(`${baseApiUrl}/refresh-token`)
					try {
						const res = await fetch(`${baseApiUrl}/refresh-token`, {
							method: 'POST',
							headers: {
								'Content-Type': 'application/json'
							},
							body: JSON.stringify({
								refresh_token: token?.refresh_token
							})
						})

						const refreshed = await res.json()
						console.log('Response from refresh-token API server:', refreshed)

						if (res.ok && refreshed?.access_token && refreshed.refresh_token) {
							token.access_token = refreshed.access_token
							token.token_expires_at = refreshed.expires_at
							  session.access_token = refreshed.access_token
                            session.token_expires_at = refreshed.expires_at
							if (refreshed.refresh_token) {
								token.refresh_token = refreshed.refresh_token
							}
							 console.log('Token refreshed successfully')
							return { ...token }
						} else {
							 console.log('Failed to refresh token')
							return null
						}
					} catch (error) {
						console.error('Refresh token error:', error)
						 console.log(error)
						return { ...token, error: 'RefreshAccessTokenError' }
					} */
				}
			} else {
				 console.log('No token_expires_at, invalidating session')
				return null
			}
			console.log('return= ', token.refresh_token)
			return {
				  ...session,
				...token,
				token_expires_at: token.token_expires_at
			}
		}
	}
}

export default NextAuth(authOptions)
