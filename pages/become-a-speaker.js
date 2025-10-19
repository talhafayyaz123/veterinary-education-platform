import React from 'react'
import BecomeSpeaker from '../components/PageComponents/BecomeSpeaker/BecomeSpeaker'
import { baseApiUrl } from '../utils/config'

const becomeSpeaker = ({ data }) => {
	return <BecomeSpeaker data={data} />
}

export default becomeSpeaker

export async function getServerSideProps() {
	const data = await fetch(`${baseApiUrl}/become-a-speaker`).then((res) => res.json())

	return {
		props: {
			data: data
		}
	}
}
