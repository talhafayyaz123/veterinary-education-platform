import axios from 'axios'
import React, { useState, useEffect, createContext } from 'react'
import { baseApiUrl, vetProBaseApiUrl } from '../utils/config'
import { signOut, useSession } from 'next-auth/react'
import signoutFunc from '../utils/signout'
import { useRouter } from 'next/router'
import usePreviousRoute from '../utils/getPreviousRoute'
import useLocalStorageState from 'use-local-storage-state'
import Cookies from 'js-cookie'
import useSocket from '../utils/socket'
import Modal from '../components/UI/Modal/Modal'

const GlobalProvider = createContext()

const AppProvider = ({ children }) => {
	// const [cartItemsData, setcartItemsData] = useState()
	// const [cartitemsLength, setcartitemsLength] = useState(null)
	const [btnloading, setbtnloading] = useState(false)
	const [btndisabled, setbtndisabled] = useState(false)
	const [formSuccess, setformSuccess] = useState(false)
	const [showresMsg, setshowresMsg] = useState(false)
	const [wishListItemsLength, setwishListItemsLength] = useState(null)
	const [modal, setModal] = useState(false)
	// const [cartLoading, setcartLoading] = useState(false)
	// const [itemDeleting, setitemDeleting] = useState(false)
	// const [clickedProduct, setclickedProduct] = useState(null)

	// for location and IPTime

	const [ipTime, setipTime] = useState(null)
	const [location, setLocation] = useState(null)

	const [error, setError] = useState(null)
	const [locationtime, setLocationTime] = useState(null)

	const userId = Cookies.get('vet_tech_user_id')
	const socket = useSocket(userId)
	const [userData, setuserData] = useState({})
	const [userProfileData, setuserProfileData] = useState({})
	const [userActive, setuserActive] = useState(true)

	const [redirectedToJobProfilePages, setredirectedToJobProfilePages] = useLocalStorageState('j-p-p', {
		defaultValue: false
	})

	const [resMsg, setresMsg] = useState('')

	const { data: session, status, update  } = useSession()

	const router = useRouter()

	const prevUrl = usePreviousRoute()

	// get user data func
	const getUserData = async () => {
		const res = await axios(`${baseApiUrl}/user/get-profile/${session?.user?.id}`)
		res?.data?.success && setuserData(res?.data?.customer)
		res?.data?.success && Cookies.set('vet_tech_user_id', res?.data?.customer?.id)
	}

	// check user status func
	const getUserStatus = async () => {
		const res = await axios.get(`${baseApiUrl}/get-user-details/${session?.user?.email}`)
		if (res?.data?.active !== 1 || res?.data?.allow_on_vetandtech !== 1 || res?.data?.soft_delete !== 0) {
			setuserActive(false)
			signoutFunc(router, '/auth/signin')
		}
	}

	// wishlist
	const getwishListItemsLength = async () => {
		const res = await axios(`${vetProBaseApiUrl}/vet-pro/wishlist-count/${session?.user?.id}`)
		setwishListItemsLength(res?.data?.success ? res?.data?.job_wishlist_count : 0)
	}

	useEffect(() => {
		session?.user?.id !== undefined && getwishListItemsLength()
	}, [session?.user?.id])

	const getUserProfileData = async () => {
		const res = await axios(`${vetProBaseApiUrl}/vet-pro/profile-data/${session?.user?.id}`)
		setuserProfileData(res?.data?.success ? res?.data?.customer : 0)
	}

	useEffect(() => {
		session?.user?.id !== undefined && getUserProfileData()
	}, [session?.user?.id])

	// get user status
	useEffect(() => {
		if (session && session?.user?.email !== undefined && session?.user?.id !== undefined) {
			getUserData()
			if (socket) {
				const handleReceiveMessage = async (data) => {
					getUserStatus()
				}
				socket.on('job_notification', handleReceiveMessage)
			}
		}
	}, [session, setuserData, socket])

	useEffect(() => {
		
		const links = document.querySelectorAll('.dynamic-data a')
	 	links?.length > 0 && links.forEach((link) => (!link.querySelector('img') && link.classList.add('link'), link.setAttribute('target', '_blank')))
	   
		if (!session?.token_expires_at || !session?.refresh_token) return
		const expiresAt = new Date(session.token_expires_at)
		const date = new Date()
		
		const diffMilliseconds = expiresAt - date
		const diffMinutes = diffMilliseconds / (1000 * 60)
		const diffSeconds = diffMilliseconds / 1000
		console.log(`Time until expiration: ${diffMinutes} minutes`)

			// Time to refresh the token
		const refreshAccessToken = async () => {
        try {
          const res = await fetch(`${baseApiUrl}/refresh-token`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              refresh_token: session.refresh_token,
            }),
          })

          const refreshed = await res.json()
          console.log('Client-side refresh response:', refreshed)
         
          if (res.ok && refreshed?.access_token && refreshed?.refresh_token) {
            // Update session manually using next-auth update()
            await update({
            ...session,
            accessToken: refreshed.access_token,
            token_expires_at: refreshed.expires_at,
            refresh_token: refreshed.refresh_token || session.refresh_token,
          });
			
		  console.log(refreshed.refresh_token);
		    return true
          } else {
           console.log('Failed to refresh token, signing out...')
            signOut()
			 return false;
          }
        } catch (err) {
          console.error('Client-side refresh error:', err)
        }
      }
		if (date > expiresAt) {
			 setModal(true)
			 setTimeout(() => {
				signOut()
			 }, 5500);
		  return false;
     // refreshAccessToken()
    }
	}, [router?.asPath])

	// useEffect(() => {
	// 	!redirectedToJobProfilePages && session?.user?.id && session?.user?.redirection && (router?.push(session?.user?.redirection_url), setredirectedToJobProfilePages(true))
	// }, [session?.user?.id, redirectedToJobProfilePages])

	// cart items list
	// const getCartItemsLength = async () => {
	// 	setcartLoading(true)
	// 	const res = await axios(`${baseApiUrl}/view-cart/course/${session?.user?.id}`)
	// 	setcartItemsData(res?.data?.cart_item)
	// 	setcartitemsLength(res?.data?.cart_item ? res?.data?.cart_item?.length : 0)
	// 	setcartLoading(false)
	// }

	// add to cart handler
	// const addTocartItem = async (id) => {
	// 	setbtnloading(true)
	// 	setbtndisabled(true)
	// 	const data = {
	// 		customer_id: session?.user?.id,
	// 		type: 'vetandtech',
	// 		cart_item: {
	// 			id: id,
	// 			quantity: 1
	// 		}
	// 	}
	// 	const res = await axios.post(`${baseApiUrl}/add-to-cart`, data)

	// 	getCartItemsLength()
	// 	res?.data?.success === true ? setformSuccess(true) : setformSuccess(false)
	// 	setresMsg(res?.data?.message)
	// 	setbtnloading(false)
	// 	setbtndisabled(false)
	// 	setshowresMsg(true)
	// }

	// delete cart item
	// const deleteItemHandler = async (id, index) => {
	// 	setitemDeleting(true)
	// 	setclickedProduct(index)
	// 	const data = {
	// 		customer_id: session?.user?.id,
	// 		type: 'vetandtech',
	// 		cart_item: id
	// 	}

	// 	const res = await axios.post(`${baseApiUrl}/courses/delete-cart`, data)
	// 	await getCartItemsLength()
	// 	setitemDeleting(false)
	// 	setclickedProduct()
	// }

	// geoLocation()

	const requestLocation = () => {
		if (!navigator.geolocation) {
			setError('Geolocation is not supported by your browser.')
			return
		}

		navigator.geolocation.getCurrentPosition(
			(position) => {
				setLocation({
					lat: position.coords.latitude,
					lon: position.coords.longitude
				})

				getTimeIp(Number(position.coords.latitude), Number(position.coords.longitude))
			},
			(err) => {
				setError(err.message)
			}
		)
	}
	const getTimeIp = async (lat, lon) => {
		try {
			const response = await fetch(`https://timeapi.io/api/Time/current/coordinate?latitude=${lat}&longitude=${lon}`)
			const data = await response.json()
			setLocationTime(data)
		} catch (error) {
			console.error('Error fetching IP address time', error)
		}
	}

	// ip address
	const getClientIp = async () => {
		try {
			const response = await fetch('https://api.ipify.org?format=json')
			const data = await response.json()

			getTimeIpAddress(data?.ip)
		} catch (error) {
			console.error('Error fetching IP address:', error)
		}
	}

	// Get Time Based on IP
	const getTimeIpAddress = async (ip) => {
		try {
			const response = await fetch(`https://timeapi.io/api/time/current/ip?ipAddress=${ip}`)
			const data = await response.json()
			setipTime(data)
		} catch (error) {
			console.error('Error fetching IP address time:', error)
		}
	}

	useEffect(() => {
		requestLocation()
		getClientIp()
		
	}, [])

	return (
		<GlobalProvider.Provider
			value={{
				// cartitemsLength,
				// addTocartItem,
				// cartItemsData,
				// setcartItemsData,
				// cartLoading,
				// deleteItemHandler,
				// getCartItemsLength,
				btnloading,
				setbtnloading,
				btndisabled,
				setbtndisabled,
				resMsg,
				setresMsg,
				formSuccess,
				setformSuccess,
				showresMsg,
				setshowresMsg,
				// clickedProduct,
				// itemDeleting,
				getUserData,
				userData,
				userActive,
				setuserActive,
				prevUrl,
				redirectedToJobProfilePages,
				setredirectedToJobProfilePages,
				wishListItemsLength,
				setwishListItemsLength,
				locationtime,
				ipTime,
				userProfileData,
				getUserProfileData,
				modal,
				setModal,
			}}
		>
			{children}
		</GlobalProvider.Provider>
	)
}

export { AppProvider, GlobalProvider }
