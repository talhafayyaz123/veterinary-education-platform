import React from 'react'
import LandingPageVetPro360 from '../components/PageComponents/LandingPageVetPro360/LandingPageVetPro360'
import { vetProBaseApiUrl } from '../utils/config'

const LandingPageVetPro = ({ main }) => {
	return <LandingPageVetPro360 vetData={main} />
}

export default LandingPageVetPro

export async function getServerSideProps() {
	const data = await fetch(`${vetProBaseApiUrl}/pages/main`).then((resp) => resp.json())

	return {
		props: {
			main: data
		}
	}
}
