import React from 'react'
import CommonDiseasesAnimal from '../../../components/PageComponents/CommonDiseasesAnimal/CommonDiseasesAnimal'
import { baseApiUrl } from '../../../utils/config'

const CommonDiseases = ({ commondiseases }) => {
	return <CommonDiseasesAnimal commondiseases={commondiseases} />
}

export default CommonDiseases

export async function getServerSideProps() {
	// const data = await fetch(`${baseApiUrl}/resources/common-diseases`).then((resp) => resp.json())
	const data = await fetch(`${baseApiUrl}/resources/animals`).then((resp) => resp.json())
	return {
		props: {
			commondiseases: data
		}
	}
}
