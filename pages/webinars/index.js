import React from 'react'
import Webinars from '../../components/PageComponents/Webinars/Webinars'
import { baseApiUrl } from '../../utils/config'

const index = ({ webinars }) => {
	return <Webinars webinars={webinars} />
}

export default index

export async function getServerSideProps() {
	const webinars = await fetch(`${baseApiUrl}/webinars`).then((res) => res.json())

	return {
		props: {
			webinars: webinars
		}
	}
}
