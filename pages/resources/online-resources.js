import React from 'react'
import OnlineResourcess from '../../components/PageComponents/OnlineResources/OnlineResources'
import { baseApiUrl } from '.././../utils/config'

function onlineresources({ data }) {
	return (
		<>
			<OnlineResourcess data={data} />;
		</>
	)
}

export default onlineresources

export async function getServerSideProps() {
	const result = await fetch(`${baseApiUrl}/resources/onlineresources`).then((res) => res.json())

	return {
		props: {
			data: result
		}
	}
}
