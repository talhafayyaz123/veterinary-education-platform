import React from 'react'
import Blogs from '../components/PageComponents/Blogs/Blogs'
import { baseApiUrl } from '../utils/config'

const blogs = ({ data }) => {
	return <Blogs blogs={data} />
}

export default blogs

export async function getServerSideProps() {
	const res = await fetch(`${baseApiUrl}/blogs`).then((resp) => resp.json())

	return {
		props: {
			data: res
		}
	}
}
