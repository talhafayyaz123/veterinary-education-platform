import React from 'react'
import { baseApiUrl } from '../utils/config'
import LiveWebinar from '../components/PageComponents/LiveWebinar/LiveWebinar'

const index = ({ webinars }) => {
	return <LiveWebinar webinars={webinars} />
}

export default index

export async function getServerSideProps() {
	const response = await fetch(`${baseApiUrl}/webinars-listing`, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json'
		},
		body: JSON.stringify({
			type: 'upcoming',
			platform: 'web',
			website: 'vetandtech'
		})
	})

	const webinars = await response.json()

	return {
		props: {
			webinars
		}
	}
}
