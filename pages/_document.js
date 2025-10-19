import { Html, Head, Main, NextScript } from 'next/document'
import Image from 'next/image'
// import { GTM_ID } from '../lib/gtm'

export default function Document() {
	return (
		<Html>
			<Head>
				<link rel='preconnect' href='https://fonts.googleapis.com' />
				<link rel='preconnect' href='https://fonts.gstatic.com' crossOrigin />
				<link href='https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap' rel='stylesheet' />
			</Head>
			<body>
				{process.env.NEXT_PUBLIC_APP_ENV == 'live' && (
					<>
						{/* <noscript>
					<iframe src={`https://www.googletagmanager.com/gtag/js?id=${GTM_ID}`} height='0' width='0' style={{ display: 'none', visibility: 'hidden' }} />
					</noscript> */}

						<noscript src={`https://www.googletagmanager.com/gtag/js?id=AW-11114760134`} />

						<noscript>
							<Image height='1' width='1' style={{ display: 'none' }} src={`https://px.ads.linkedin.com/collect/?pid=5381577&fmt=gif`} alt='linkedin-tag' />
						</noscript>
					</>
				)}

				<Main />
				<NextScript />
			</body>
		</Html>
	)
}
