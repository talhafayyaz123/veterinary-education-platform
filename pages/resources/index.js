import React from 'react'
import Resources from '../../components/PageComponents/Resources/Resources'
import { baseApiUrl } from '../../utils/config'

const resources = ({ data }) => {
	return <Resources data={data} />
}

export default resources

export async function getServerSideProps() {
	const res = await fetch(`${baseApiUrl}/resources/resources`).then((resp) => resp.json())

	return {
		props: {
			data: res
		}
	}
}
