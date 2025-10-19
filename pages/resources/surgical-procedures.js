import React from 'react'
import SurgicalProcedures from '../../components/PageComponents/SurgicalProcedures/SurgicalProcedures'
import { baseApiUrl } from '../../utils/config'

const surgicalprocedures = ({ data }) => {
	return <SurgicalProcedures data={data} />
}

export default surgicalprocedures

export async function getServerSideProps() {
	const result = await fetch(`${baseApiUrl}/resources/surgical-procedures`).then((res) => res.json())

	return {
		props: {
			data: result
		}
	}
}
