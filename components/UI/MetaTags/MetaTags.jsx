import Head from 'next/head'
import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/router'

const MetaTags = ({ title, description, keywords, ogImg, ogWidth, ogHeight, children, schema }) => {
	const router = useRouter()
	const [canonicalUrl, setCanonicalUrl] = useState('')
	useEffect(() => {
		const url = `https://www.vetandtech.com${router?.asPath}`
		setCanonicalUrl(url)
	}, [router.asPath])
	return (
		<Head>
			<meta charSet='UTF-8' />
			<meta httpEquiv='X-UA-Compatible' content='IE=edge' />
			<meta name='viewport' content='width=device-width, initial-scale=1.0' />
			<meta name='google-site-verification' content='MnAZxSbaTsreQ3UTBmmNhfyAeBdkA2nr1eselOG7TiA' />
			<meta name='msvalidate.01' content='DFEA627A61A8A369D542119D836FDCCF' />
			<meta name='yandex-verification' content='c6e6e5d19d339676' />
			<meta name='p:domain_verify' content='59839a4967fd727d3ca6d4d6feea1d39' />

			{/* preconnect links like analytics link */}
			{process.env.NEXT_PUBLIC_APP_ENV == 'live' && <link rel='preconnect' href='https://www.googletagmanager.com' />}
			{process.env.NEXT_PUBLIC_APP_ENV == 'live' && <link rel='preconnect' href='https://connect.facebook.net' />}

			<script
				dangerouslySetInnerHTML={{
					__html: `
							!function(f,b,e,v,n,t,s)
							{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
							n.callMethod.apply(n,arguments):n.queue.push(arguments)};
							if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
							n.queue=[];t=b.createElement(e);t.async=!0;
							t.src=v;s=b.getElementsByTagName(e)[0];
							s.parentNode.insertBefore(t,s)}(window,document,'script',
							'https://connect.facebook.net/en_US/fbevents.js');
							fbq('init', '182422304150454');
							fbq('track', 'Lead');`
				}}
			/>
			<noscript>
				<img height='1' width='1' style={{ display: 'none' }} src='https://www.facebook.com/tr?id=182422304150454&ev=Lead&noscript=1' />
			</noscript>

			{/* SEO */}
			<title>{title}</title>
			<meta key='description' name='description' content={description} />
			<meta key='keywords' name='keywords' content={keywords} />
			<meta key='author' name='author' content='GTechSources' />
			<link href={canonicalUrl} rel='canonical' />
			{schema && <script type='application/ld+json'>{schema}</script>}

			{/* for windows */}
			<meta name='msapplication-TileColor' content='#fff' />
			<meta name='msapplication-TileImage' content='/logox32.png' />
			<meta name='msapplication-config' content='/browserconfig.xml' />

			{/* for facebook sharing  */}
			<meta key='og-title' property='og:title' content={title} />
			<meta key='og-site_name' property='og:site_name' content='Vet and Tech' />
			<meta key='og-url' property='og:url' content={`https://www.vetandtech.com${router?.asPath}`} />
			<meta key='og-description' property='og:description' content={description} />
			<meta key='og-type' property='og:type' content='website' />
			<meta key='og-image' property='og:image' content={ogImg ? ogImg : 'https://www.vetandtech.com/icons/og-logo.jpg'} />
			<meta key='og-image-width' property='og:image:width' content={ogWidth ? ogWidth : 1200} />
			<meta key='og-image-height' property='og:image:height' content={ogHeight ? ogHeight : 630} />

			{/* for twitter sharing */}
			<meta key='twitter-card' name='twitter:card' content='summary_large_image' />
			<meta key='twitter-site' name='twitter:site' content='https://twitter.com/VetandTech' />
			<meta key='twitter-creator' name='twitter:creator' content='https://twitter.com/VetandTech' />
			<meta key='twitter-title' name='twitter:title' content={title} />
			<meta key='twitter-description' name='twitter:description' content={description} />
			<meta key='twitter-image' name='twitter:image' content={ogImg} />

			{/* favicons */}
			<link rel='shortcut icon' type='image/png' sizes='16x16' href='/logox16.png' />
			<link rel='shortcut icon' type='image/png' sizes='32x32' href='/logox32.png' />
			<link rel='apple-touch-icon' sizes='180x180' type='image/png' href='/logox180.png' />
			<link rel='shortcut icon' type='image/x-icon' href='/favicon.ico' />
			<link rel='mask-icon' href='/dvm-white-logo.svg' color='#fff' />
			{children && children}
		</Head>
	)
}

export default MetaTags
