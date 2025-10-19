import React from 'react'
import EducationalPrograms from '../../components/PageComponents/EducationalPrograms/EducationalPrograms'
import { baseApiUrl } from '../../utils/config'

const educationalprograms = ({ programs }) => {
	return <EducationalPrograms data={programs} />
}

export default educationalprograms

export async function getServerSideProps() {
	const res = await fetch(`${baseApiUrl}/resources/programs`).then((resp) => resp.json())

	return {
		props: {
			programs: res
		}
	}
}
