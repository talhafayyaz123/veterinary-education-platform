import React from 'react'
// import BuyDirect from '../components/PageComponents/LandingPage/BuyDirect/BuyDirect'
import FAQ from '../components/PageComponents/LandingPage/FAQ/FAQ'
import Hero from '../components/PageComponents/LandingPage/Hero/Hero'
import IntroVetandTech from '../components/PageComponents/LandingPage/IntroVetandTech/IntroVetandTech'
import SellerPortal from '../components/PageComponents/LandingPage/SellerPortal/SellerPortal'
import Speakers from '../components/PageComponents/LandingPage/Speakers/Speakers'
import VetResources from '../components/PageComponents/LandingPage/VetResources/VetResources'
import Webinars from '../components/PageComponents/LandingPage/Webinars/Webinars'
import VTFriends from '../components/PageComponents/LandingPage/VTFriends/VTFriends'
import { baseApiUrl } from '../utils/config'

const index = ({ speakers, webinars }) => {
	return (
		<div>
			<Hero />
			<IntroVetandTech />
			<VetResources />
			<Speakers speakers={speakers} />
			<Webinars webinars={webinars?.webinar} />
			<SellerPortal />
			<VTFriends />
			{/* <BuyDirect topCategories={topCategories} /> */}
			<FAQ />
		</div>
	)
}

export default index

export async function getServerSideProps() {
	const data = await fetch(`${baseApiUrl}/speakers`).then((res) => res.json())
	const webinars = await fetch(`${baseApiUrl}/webinars`).then((res) => res.json())

	return {
		props: {
			speakers: data.speakers,
			webinars: webinars
		}
	}
}
