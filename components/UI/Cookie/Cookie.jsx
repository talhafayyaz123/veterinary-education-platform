import React, { useEffect, useState } from 'react'
import styles from './Cookie.module.css'
import useLocalStorageState from 'use-local-storage-state'

const Cookie = () => {
	const [cookieAcceptance, setcookieAcceptance] = useLocalStorageState('cookie-acceptance', {
		defaultValue: 0
	})

	const [showCookie, setshowCookie] = useState(false)

	useEffect(() => {
		setTimeout(() => {
			cookieAcceptance !== 1 && setshowCookie(true)
		}, 5000)
	}, [cookieAcceptance])

	return (
		<div className={`${styles.cookie_container} ${cookieAcceptance !== 1 && showCookie && styles.show_cookie} white-bg shadow radius transition`}>
			<div className={`${styles.cls_btn} white-bg full-radius secondary-border`} onClick={() => setshowCookie(false)}>
				<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='var(--secondary)'>
					<path strokeLinecap='round' strokeLinejoin='round' d='M6 18L18 6M6 6l12 12' />
				</svg>
			</div>
			<div className={`${styles.cookie_inner_container} radius`}>
				<div className={styles.cookie_wrapper}>
					<p className='gray-color'>This site uses cookies to help personalize content, tailor your experience and to keep you logged in if you register. By continuing to use this site, you are consenting to our use of cookies.</p>
					{/* <button className='secondary-btn white-color' onClick={() => setcookieAcceptance(1)}> */}
					<button className='secondary-btn white-color' onClick={() => setcookieAcceptance(1)}>
						Accept
					</button>
				</div>
			</div>
		</div>
	)
}

export default Cookie
