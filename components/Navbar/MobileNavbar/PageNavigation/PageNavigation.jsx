import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import styles from './PageNavigation.module.css'
import { baseApiUrl } from '../../../../utils/config.js'
import { useRouter } from 'next/router.js'
import { useSession } from 'next-auth/react'
import { unlockScroll } from '../../../../utils/scrollLock.js'

const PageNavigation = ({ showMobPagesNav, setShowMobPagesNav, setModal }) => {
	const { data: session } = useSession()
	const router = useRouter()
	const [animalLinks, setanimalLinks] = useState([])
	const getanimalLinks = async () => {
		const res = await fetch(`${baseApiUrl}/resources/animals`).then((resp) => resp.json())
		setanimalLinks(res?.animals)
	}
	useEffect(() => {
		getanimalLinks()
	}, [])

	return (
		<div className={`${styles.page_navigation_container} modal-bg transition ${showMobPagesNav ? 'show-bd' : 'hide-bd'}`}>
			<div className={`${styles.page_navigation_wrapper} white-bg sidebar transition ${showMobPagesNav && 'show-sidebar'}`}>
				<h4 className='white-color black-bg'>
					<span>Menu</span>

					<svg onClick={() => (setShowMobPagesNav(false), unlockScroll())} xmlns='http://www.w3.org/2000/svg' className='page-navigation-close-btn' fill='none' width={25} viewBox='0 0 24 24' stroke='#fff'>
						<path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M6 18L18 6M6 6l12 12' />
					</svg>
				</h4>
				<ul>
					<li>
						{router?.pathname !== '/' ? (
							<Link href='/'>
								<a onClick={() => (setShowMobPagesNav(false), unlockScroll())}>Home</a>
							</Link>
						) : (
							<a> Home </a>
						)}
					</li>
				</ul>

				<ul>
					<li className={router?.pathname === '/vet-tech-news' ? styles.active_nav : undefined}>
						{router?.pathname !== '/vet-tech-news' ? (
							<Link href='/vet-tech-news'>
								<a onClick={() => (setShowMobPagesNav(false), unlockScroll())}> Vet Tech News </a>
							</Link>
						) : (
							<a> Vet Tech News </a>
						)}
					</li>
					<li className={router?.pathname === '/blogs' ? styles.active_nav : undefined}>
						{router?.pathname !== '/blogs' ? (
							<Link href='/blogs'>
								<a onClick={() => (setShowMobPagesNav(false), unlockScroll())}> Blogs </a>
							</Link>
						) : (
							<a> Blogs </a>
						)}
					</li>
					<li className={router?.pathname === '/speakers' ? styles.active_nav : undefined}>
						{router?.pathname !== '/speakers' ? (
							<Link href='/speakers'>
								<a onClick={() => (setShowMobPagesNav(false), unlockScroll())}> Speakers </a>
							</Link>
						) : (
							<a> Speakers </a>
						)}
					</li>
					<li className={router?.pathname === '/become-a-speaker' ? styles.active_nav : undefined}>
						{router?.pathname !== '/become-a-speaker' ? (
							<Link href='/become-a-speaker'>
								<a onClick={() => (setShowMobPagesNav(false), unlockScroll())}> Become a Speaker </a>
							</Link>
						) : (
							<a> Become a Speaker </a>
						)}
					</li>

					{/* <li className={router?.pathname === '/webinars' ? styles.active_nav : undefined}>
						{router?.pathname !== '/webinars' ? (
							<Link href='/webinars'>
								<a onClick={() => (setShowMobPagesNav(false), unlockScroll())}> Webinars </a>
							</Link>
						) : (
							<a> Webinars </a>
						)}
					</li> */}
					{session ? (
						<li className={router?.asPath?.includes('/pet-badges') ? styles.active_nav : undefined}>
							{!router?.asPath?.includes('/pet-badges') ? (
								<Link href={`/dashboard/pet-badges`}>
									<a onClick={() => (setShowMobPagesNav(false), unlockScroll())}> Pet Badges </a>
								</Link>
							) : (
								<a> Pet Badges </a>
							)}
						</li>
					) : (
						<li className={router?.asPath?.includes('/pet-badges') ? styles.active_nav : undefined}>
							<Link href='/auth/signin?r=pet-badges'>
								<a onClick={() => (setShowMobPagesNav(false), unlockScroll())}> Pet Badges </a>
							</Link>
						</li>
					)}

					<ul>
						<li>
							<h4>VetPro360</h4>
						</li>
						<li className={router?.pathname === '/vetpro-360' ? styles.active_nav : undefined}>
							{router?.pathname !== '/vetpro-360' ? (
								<Link href='/vetpro-360'>
									<a onClick={() => (setShowMobPagesNav(false), unlockScroll())}>VetPro360</a>
								</Link>
							) : (
								<a>VetPro360 </a>
							)}
						</li>

						<li className={router?.pathname === '/clinics' ? styles.active_nav : undefined}>
							{router?.pathname !== '/clinics' ? (
								<Link href='/clinics'>
									<a onClick={() => (setShowMobPagesNav(false), unlockScroll())}>Clinics</a>
								</Link>
							) : (
								<a> Clinics</a>
							)}
						</li>

						<li>
							<a href={`${process.env.NEXT_PUBLIC_APP_ENV == 'dev' ? 'https://dev-hiring.vetpro360.com' : 'https://hiring.vetpro360.com'}/login`} target='_blank' rel='noopener noreferrer'>
								Employer Login
							</a>
						</li>

						<li className={router?.pathname === '/vetpro-360-about' ? styles.active_nav : undefined}>
							{router?.pathname !== '/vetpro-360-about' ? (
								<Link href='/vetpro-360-about'>
									<a onClick={() => (setShowMobPagesNav(false), unlockScroll())}>About VetPro360</a>
								</Link>
							) : (
								<a> About VetPro360</a>
							)}
						</li>
						<li className={router?.pathname === '/vetpro-360-faqs' ? styles.active_nav : undefined}>
							{router?.pathname !== '/vetpro-360-faqs' ? (
								<Link href='/vetpro-360-faqs'>
									<a onClick={() => (setShowMobPagesNav(false), unlockScroll())}>VetPro360 FAQs</a>
								</Link>
							) : (
								<a> VetPro360 FAQs </a>
							)}
						</li>
						<li className={router?.pathname === '/vetpro-360-pricing' ? styles.active_nav : undefined}>
							{router?.pathname !== '/vetpro-360-pricing' ? (
								<Link href='/vetpro-360-pricing'>
									<a onClick={() => (setShowMobPagesNav(false), unlockScroll())}>VetPro360 Pricing</a>
								</Link>
							) : (
								<a>VetPro360 Pricing </a>
							)}
						</li>
						<li className={router?.pathname === '/vetpro-360-terms' ? styles.active_nav : undefined}>
							{router?.pathname !== '/vetpro-360-terms' ? (
								<Link href='/vetpro-360-terms'>
									<a onClick={() => (setShowMobPagesNav(false), unlockScroll())}>Terms of use</a>
								</Link>
							) : (
								<a> Terms of use </a>
							)}
						</li>
					</ul>
				</ul>

				<ul>
					<li>
						<h4>Webinars</h4>
					</li>
					<li className={router?.pathname === '/webinars' ? styles.active_nav : undefined}>
						{router?.pathname !== 'webinars' ? (
							<Link href='/webinars'>
								<a onClick={() => (setShowMobPagesNav(false), unlockScroll())}>Webinars</a>
							</Link>
						) : (
							<a> Webinars </a>
						)}
					</li>

					<li className={router?.pathname === '/webinars' ? styles.active_nav : undefined}>
						{router?.pathname !== '/webinars' ? (
							<Link href='/webinars'>
								<a onClick={() => (setShowMobPagesNav(false), unlockScroll())}>Live / Upcoming Webinars</a>
							</Link>
						) : (
							<a> Live / Upcoming Webinars </a>
						)}
					</li>

					<li className={router?.pathname === '/past-webinars' ? styles.active_nav : undefined}>
						{router?.pathname !== '/past-webinars' ? (
							<Link href='/past-webinars'>
								<a onClick={() => (setShowMobPagesNav(false), unlockScroll())}>Past / On-Demand Webinars</a>
							</Link>
						) : (
							<a> Past / On-Demand Webinars </a>
						)}
					</li>
					<li onClick={() => setModal(true)}>
						<a>Request a Certificate</a>
					</li>
				</ul>

				<ul>
					<li>
						<h4>Vet Resources</h4>
					</li>
					<li className={router?.pathname === '/resources' ? styles.active_nav : undefined}>
						{router?.pathname !== 'resources' ? (
							<Link href='/resources'>
								<a onClick={() => (setShowMobPagesNav(false), unlockScroll())}>Vet Resources</a>
							</Link>
						) : (
							<a> Vet Resources </a>
						)}
					</li>

					<li className={router?.pathname === '/resources/educational-programs' ? styles.active_nav : undefined}>
						{router?.pathname !== '/resources/educational-programs' ? (
							<Link href='/resources/educational-programs'>
								<a onClick={() => (setShowMobPagesNav(false), unlockScroll())}>Educational Programs</a>
							</Link>
						) : (
							<a> Educational Programs </a>
						)}
					</li>
					<li className={router?.pathname === '/resources/online-resources' ? styles.active_nav : undefined}>
						{router?.pathname !== '/resources/online-resources' ? (
							<Link href='/resources/online-resources'>
								<a onClick={() => (setShowMobPagesNav(false), unlockScroll())}>Online Resources</a>
							</Link>
						) : (
							<a> Online Resources </a>
						)}
					</li>

					<li className={router?.pathname === '/resources/associations' ? styles.active_nav : undefined}>
						{router?.pathname !== '/resources/associations' ? (
							<Link href='/resources/associations'>
								<a onClick={() => (setShowMobPagesNav(false), unlockScroll())}>Associations</a>
							</Link>
						) : (
							<a> Associations </a>
						)}
					</li>

					<li className={router?.pathname === '/resources/surgical-procedures' ? styles.active_nav : undefined}>
						{router?.pathname !== '/resources/surgical-procedures' ? (
							<Link href='/resources/surgical-procedures'>
								<a onClick={() => (setShowMobPagesNav(false), unlockScroll())}>Surgical Procedures</a>
							</Link>
						) : (
							<a> Surgical Procedures </a>
						)}
					</li>

					<li className={router?.pathname === '/resources/conferences' ? styles.active_nav : undefined}>
						{router?.pathname !== '/resources/conferences' ? (
							<Link href='/resources/conferences'>
								<a onClick={() => (setShowMobPagesNav(false), unlockScroll())}>Conferences</a>
							</Link>
						) : (
							<a> Conferences </a>
						)}
					</li>
				</ul>

				<ul>
					<li>
						<h4>Common Diseases</h4>
					</li>
					<li className={router?.pathname === '/resources/common-diseases' ? styles.active_nav : undefined}>
						{router?.pathname !== '/resources/common-diseases' ? (
							<Link href='/resources/common-diseases'>
								<a onClick={() => (setShowMobPagesNav(false), unlockScroll())}>Common Diseases</a>
							</Link>
						) : (
							<a> Common Diseases </a>
						)}
					</li>
					{animalLinks?.map((link, index) => {
						return (
							<li key={index} className={router?.asPath === `/resources/common-diseases/${link?.slug}` ? styles.active_nav : undefined}>
								{router?.asPath !== `/resources/common-diseases/${link?.slug}` ? (
									<Link href={`/resources/common-diseases/${link?.slug}`}>
										<a onClick={() => (setShowMobPagesNav(false), unlockScroll())}>{link?.name}</a>
									</Link>
								) : (
									<a> {link?.name} </a>
								)}
							</li>
						)
					})}
				</ul>
			</div>
		</div>
	)
}

export default PageNavigation
