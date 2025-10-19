import { getSession } from 'next-auth/react'
import React from 'react'
import { vetProBaseApiUrl } from '../utils/config'
import VTQualification from '../components/PageComponents/VTQualification/VTQualification'

const vtqualification = ({ data }) => {
	console.log('data', data)
	return <VTQualification data={data} />
}

export default vtqualification

export async function getServerSideProps(context) {
	const user = await getSession(context)

	const res = await fetch(`${vetProBaseApiUrl}/vet-pro/profile-data/${user?.user?.id}`).then((resp) => resp.json())

	if (res?.user_job_preference === null) {
		return {
			redirect: {
				destination: '/vt-availability',
				permanent: false
			}
		}
	} else if (res?.user_job_preference?.next_step !== 'vt-qualifications' && res?.user_job_preference?.next_step !== 'vt-about' && res?.user_job_preference?.next_step !== 'profile-complete') {
		return {
			redirect: {
				destination: `/${res?.user_job_preference?.next_step}`,
				permanent: false
			}
		}
	}

	return {
		props: {
			data: res
		}
	}
}
