import React, { useContext, useState } from 'react'
import styles from './WishlistIcon.module.css'
import axios from 'axios'
import { vetProBaseApiUrl } from '../../../utils/config'
import { DarkLoader } from '../../Loader/Loader'
import { useSession } from 'next-auth/react'
import { GlobalProvider } from '../../../context/AppProvider'

const WishlistIcon = ({ id, userId, wishListIds, setwishListIds, wishlistType, setwishlistdata, className = '' }) => {
	const [addedtoWishlist, setaddedtoWishlist] = useState(false)
	const { setwishListItemsLength } = useContext(GlobalProvider)
	const [loading, setloading] = useState(false)

	const { data: session } = useSession()

	const addToWishlist = async (id) => {
		setloading(true)

		const data = {
			user_id: userId,
			job_id: id
		}

		const res = await axios.post(`${vetProBaseApiUrl}/vet-pro/job-add-to-wishlist`, data)
		if (res?.data?.success) {
			setwishListItemsLength(res?.data?.count)
			let findWishlistJobId = wishListIds?.find((wishlist_id) => wishlist_id == id)
			if (findWishlistJobId !== undefined) {
				const newWishlistIds = wishListIds?.filter((wishlist_id) => wishlist_id !== id)
				setwishListIds([...newWishlistIds])
				setaddedtoWishlist(false)
				if (wishlistType === 'dashboard') {
					setwishlistdata((prev) => prev?.filter((job) => job?.job_id !== id))
				}
			} else {
				setaddedtoWishlist(true)

				setwishListIds((prev) => [...prev, id])
			}
		}

		setloading(false)
	}

	return (
		session?.user?.id !== undefined &&
		(loading ? (
			<DarkLoader className={`${styles.loader} ${className}`} loaderType='sml' />
		) : wishlistType !== 'dashboard' ? (
			addedtoWishlist || wishListIds?.includes(id) ? (
				<svg onClick={() => addToWishlist(id)} className={`${styles.wishlist_icon} ${className}`} xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='var(--primary)'>
					<path d='M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z' />
				</svg>
			) : (
				<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='var(--primary)' className={`${styles.wishlist_icon} ${className}`} onClick={() => addToWishlist(id)}>
					<path strokeLinecap='round' strokeLinejoin='round' d='M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z' />
				</svg>
			)
		) : (
			<svg onClick={() => addToWishlist(id)} className={`${styles.wishlist_icon} ${styles.delete_icon} ${className}`} xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='var(--red)'>
				<path
					strokeLinecap='round'
					strokeLinejoin='round'
					d='m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0'
				/>
			</svg>
		))
	)
}

export default WishlistIcon
