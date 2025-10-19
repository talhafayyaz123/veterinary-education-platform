import React from 'react'
import AboutsUs from '../components/PageComponents/VetPro360/AboutsUs/AboutsUs'
import { vetProBaseApiUrl } from '../utils/config'

const VetproAbout = ({ about }) => {
	return <AboutsUs vetData={about} />
}

export default VetproAbout

export async function getServerSideProps() {
	const data = await fetch(`${vetProBaseApiUrl}/pages/about`).then((resp) => resp.json())

	return {
		props: {
			about: data
		}
	}
}
