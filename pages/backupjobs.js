import React from 'react'
// import Jobs from '../components/PageComponents/Jobs/Jobs'
// import { baseApiUrl } from '../utils/config'
import PageNotFound from '../components/PageComponents/PageNotFound/PageNotFound'

const index = ({ data }) => {
	return <PageNotFound />
	// <Jobs data={data} />
}

export default index

// export async function getServerSideProps() {
// 	const res = await fetch(`${baseApiUrl}/jobs`).then((resp) => resp.json())

// 	return {
// 		props: {
// 			data: res
// 		}
// 	}
// }
