import React from 'react'
import Conferences from '../../components/PageComponents/Conferences/Conferences'
import { baseApiUrl } from '../../utils/config'

const conferences = ({ conferences }) => {
	return <Conferences conferences={conferences} />
}

export default conferences

export async function getServerSideProps() {
	const res = await fetch(`${baseApiUrl}/resources/conferences`).then((resp) => resp.json())

	return {
		props: {
			conferences: res
		}
	}
}
