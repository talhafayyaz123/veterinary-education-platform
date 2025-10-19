import '../public/styles/reset.css'
import '../public/styles/globals.css'
import Layout from '../components/Layout/Layout'
import NProgress from 'nprogress'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import { SessionProvider } from 'next-auth/react'
import { AppProvider } from '../context/AppProvider'
import { pageview } from '../lib/gtm'
import Script from 'next/script'
import NoInternet from '../components/PageComponents/NoInternetPage/NoInternet'
import { unlockScroll } from '../utils/scrollLock'
import 'react-phone-input-2/lib/bootstrap.css'
// import usePreviousRoute from '../utils/getPreviousRoute'
// import { usePathname } from 'next/navigation'

function MyApp({ Component, pageProps: { session, ...pageProps } }) {
	const route = useRouter()
	const [network, setnetwork] = useState(true)
	const [online, setonline] = useState(true)

	// usePreviousRoute()

	useEffect(() => {
		setonline(window.navigator.onLine)
	}, [])

	useEffect(() => {
		window.addEventListener('offline', () => {
			setonline(window.navigator.onLine)
			setnetwork(false)
		})

		window.addEventListener('online', () => {
			setonline(window.navigator.onLine)
			setnetwork(true)
		})

		if (process.env.NEXT_PUBLIC_APP_ENV == 'live') {
			// initiate facebook pixel
			import('react-facebook-pixel')
				.then((x) => x.default)
				.then((ReactPixel) => {
					ReactPixel.init('82422304150454')
					ReactPixel.pageView()
				})
		}

		route.events.on('routeChangeStart', () => {
			NProgress.start()
		})

		route.events.on('routeChangeComplete', () => {
			process.env.NEXT_PUBLIC_APP_ENV == 'live' &&
				// trigger gtag
				(pageview(),
				// trigger facebook pixel
				ReactPixel.pageView())
			NProgress.done()
			unlockScroll()

			if (typeof window !== 'undefined') {
				// clear webinar filters
				if (!window.location.href.includes('webinars')) {
					localStorage.removeItem('webnarsUpcoming')
					localStorage.removeItem('webinarsCategories')
					localStorage.removeItem('webinarsSpeakers')
				}

				// clear speakers filters
				if (!window.location.href.includes('speakers')) {
					localStorage.removeItem('speakersJobtitles')
					localStorage.removeItem('speakerInstitutes')
				}

				// clear jobs filters
				if (!window.location.href.includes('jobs')) {
					localStorage.removeItem('companyFilter')
					localStorage.removeItem('countryFilter')
					localStorage.removeItem('stateFilter')
					localStorage.removeItem('jobcategoryFilter')
					localStorage.removeItem('jobtypeFilter')
					localStorage.removeItem('workingtimeFilter')
					localStorage.removeItem('educationFilter')
					localStorage.removeItem('salarytypeFilter')
					localStorage.removeItem('minValue')
					localStorage.removeItem('maxValue')
					localStorage.removeItem('hiringFilter')
				}

				// clear educational programs filters
				if (!window.location.href.includes('educational-programs')) {
					localStorage.removeItem('educationType')
					localStorage.removeItem('educationState')
					localStorage.removeItem('educationCity')
				}

				// clear associations filters
				if (!window.location.href.includes('associations')) {
					localStorage.removeItem('associationState')
					localStorage.removeItem('associationCity')
				}

				// clear conferences filters
				if (!window.location.href.includes('conferences')) {
					localStorage.removeItem('conferencesFilter')
				}
				//  new vt-jobs
				if (!window.location.href.includes('vt-jobs')) {
					localStorage.removeItem('jobhoursfilter')
					localStorage.removeItem('jobshiftfilter')
					localStorage.removeItem('jobpayfilter')
					localStorage.removeItem('jobpositionsfilter')
					localStorage.removeItem('jobtypefilter')
					localStorage.removeItem('searchjob')
				}

				//  past webinar
				if (!window.location.href.includes('live-webinars')) {
					localStorage.removeItem('webinarsCategories-live')
					localStorage.removeItem('webinarsSpeakers-live')
				}

				// past webiar
				if (!window.location.href.includes('past-webinars')) {
					localStorage.removeItem('webinarsCategories-past')
					localStorage.removeItem('webinarsSpeakers-past')
				}
			}
		})
		return () => {
			route.events.off('routeChangeComplete', () => {
				process.env.NEXT_PUBLIC_APP_ENV == 'live' && pageview()
			})
		}
	}, [route.events, route.isReady])

	return (
		<>
			<SessionProvider session={session}>
				<AppProvider>
					<Layout network={network}>
						{online ? (
							<>
								{/* gtag */}
								{process.env.NEXT_PUBLIC_APP_ENV == 'live' && (
									<>
										<Script
											id='google-analytics'
											strategy='afterInteractive'
											dangerouslySetInnerHTML={{
												__html: `
									(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
									new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
									j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
									'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
									})(window,document,'script','dataLayer','GTM-TSVQ9D8');
								`
											}}
										/>
										<Script
											id='google-ads'
											strategy='afterInteractive'
											dangerouslySetInnerHTML={{
												__html: `
									window.dataLayer = window.dataLayer || [];
									function gtag(){dataLayer.push(arguments);}
									gtag('js', new Date());
									gtag('config', 'AW-11114760134');
								`
											}}
										/>
										<Script
											id='google-event'
											strategy='afterInteractive'
											dangerouslySetInnerHTML={{
												__html: `
									gtag('event', 'conversion', {'send_to': 'AW-11114760134/4dwdCIT1iqUYEMaP97Mp'});
								`
											}}
										/>
										<Script
											id='ms-clarity'
											strategy='afterInteractive'
											dangerouslySetInnerHTML={{
												__html: `
									(function(c,l,a,r,i,t,y){
									c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
									t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
									y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
									})(window, document, "clarity", "script", "g4dsenat3h");
							`
											}}
										/>
										<Script
											id='linkedin-partner'
											strategy='afterInteractive'
											dangerouslySetInnerHTML={{
												__html: `
									_linkedin_partner_id = "5381577";
									window._linkedin_data_partner_ids = window._linkedin_data_partner_ids || [];
									window._linkedin_data_partner_ids.push(_linkedin_partner_id);
							`
											}}
										/>
										<Script
											id='linkedin-lintrk'
											strategy='afterInteractive'
											dangerouslySetInnerHTML={{
												__html: `
									(function(l) {
									if (!l){window.lintrk = function(a,b){window.lintrk.q.push([a,b])};
									window.lintrk.q=[]}
									var s = document.getElementsByTagName("script")[0];
									var b = document.createElement("script");
									b.type = "text/javascript";b.async = true;
									b.src = "https://snap.licdn.com/li.lms-analytics/insight.min.js";
									s.parentNode.insertBefore(b, s);})(window.lintrk);
							`
											}}
										/>
									</>
								)}
								<Component {...pageProps} />{' '}
							</>
						) : (
							<NoInternet />
						)}
					</Layout>
				</AppProvider>
			</SessionProvider>
		</>
	)
}

export default MyApp
