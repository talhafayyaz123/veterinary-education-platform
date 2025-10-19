import React from 'react'
import VeterinaryAssociations from '../../components/PageComponents/VeterinaryAssociations/VeterinaryAssociations'
import { baseApiUrl } from '../../utils/config'

const veterinaryassociations = ({ data }) => {
	return <VeterinaryAssociations data={data} />
}

export default veterinaryassociations

export async function getServerSideProps() {
	const res = await fetch(`${baseApiUrl}/resources/associations`).then((resp) => resp.json())

	return {
		props: {
			data: res
		}
	}
}
