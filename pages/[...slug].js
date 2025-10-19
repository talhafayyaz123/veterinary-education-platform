import React from 'react'
import BlogDetail from '../components/PageComponents/Slug/BlogDetail/BlogDetail'
import BreadCrumb from '../components/UI/BreadCrumb/BreadCrumb'
import { baseApiUrl, vetProBaseApiUrl } from '../utils/config'
import AnimalDisease from '../components/PageComponents/Slug/AnimalDisease/AnimalDisease'
import SurgicalProcedure from '../components/PageComponents/Slug/SurgicalProcedure/SurgicalProcedure'
import DeseaseDetail from '../components/PageComponents/Slug/DeseaseDetail/DeseaseDetail'
// import JobDetail from '../components/PageComponents/Slug/JobDetail/JobDetail'
import SurgicalCategory from '../components/PageComponents/Slug/SurgicalCategory/SurgicalCategory'
import SpeakerDetail from '../components/PageComponents/Slug/SpeakerDetail/SpeakerDetail'
// import PetDetail from '../components/PageComponents/Slug/PetDetail/PetDetail'
import WebinarDetail from '../components/PageComponents/Slug/WebinarDetail/WebinarDetail'
import WebinarVideo from '../components/PageComponents/Slug/WebinarVideo/WebinarVideo'
import PageNotFound from '../components/PageComponents/PageNotFound/PageNotFound'
import CompleteProfile from '../components/PageComponents/Slug/CompleteProfile/CompleteProfile'
import VetAllJobs from '../components/PageComponents/Slug/VetAllJobs/VetAllJobs'
import { getSession } from 'next-auth/react'
import CompanyDetail from '../components/PageComponents/Slug/CompanyDetail/CompanyDetail'

const slugPage = ({ result }) => {
	console.log(result)
	return (
		<>
			<BreadCrumb breadcrumbsData={result?.breadcrumbs} />
			{result?.error === '404' || result?.message === 'Slug not Found' ? (
				<PageNotFound />
			) : result?.page_type === 'blog_detail' || result?.page_type === 'news_detail' ? (
				<BlogDetail pageType={result?.page_type} data={result} />
			) : result?.page_type === 'surgery_detail' ? (
				<SurgicalProcedure data={result} />
			) : result?.page_type === 'surgical_categories' ? (
				<SurgicalCategory data={result} />
			) : //  : result.page_type === 'job_detail' ? (
			// 	<JobDetail data={result} />
			// )
			result?.page_type === 'animal' ? (
				<AnimalDisease data={result} />
			) : result?.pet_slug && result?.disease_slug ? (
				<DeseaseDetail data={result} />
			) : result?.page_type === 'speakers_details' ? (
				<SpeakerDetail data={result} />
			) : // : result?.page_type === 'pet_detail' ? (
			// 	<PetDetail petofmonth={result} />
			// )
			result?.page_type === 'webinar_details' ? (
				<WebinarDetail result={result} />
			) : result?.page_type === 'webinar_video' ? (
				<WebinarVideo result={result} />
			) : result?.data?.page_type === 'complete_your_profile' ? (
				<CompleteProfile result={result?.data} />
			) : result?.page_type === 'job_listing' ? (
				<VetAllJobs result={result} />
			) : result?.page_type === 'company_detail' ? (
				<CompanyDetail result={result} />
			) : (
				<PageNotFound />
			)}
		</>
	)
}

export default slugPage

export async function getServerSideProps(context) {
	// const { slug } = context?.resolvedUrl

	const user = await getSession(context)

	// const lastSlug = slug[slug.length - 1]

	// const typeHeader = context?.resolvedUrl?.includes('/vetpro360-jobs/') ? user?.user?.id : 'vetandtech'

	const typeHeader = context?.resolvedUrl?.includes('/vetpro360-jobs/') || context?.resolvedUrl?.includes('/clinics/') ? user?.user?.id : 'vetandtech'

	const apiUrl = context?.resolvedUrl?.includes('/vetpro360-jobs/') || context?.resolvedUrl?.includes('/clinics/') ? vetProBaseApiUrl : baseApiUrl

	console.log('user id', user)
	const result = await fetch(`${apiUrl}${context?.resolvedUrl}`, {
		method: 'GET',

		headers: {
			type: typeHeader,

			platform: context?.resolvedUrl?.includes('/clinics/') ? null : 'vetandtech'
		}
	}).then((response) => response.json())

	// console.log('result', result, 'url', `${baseApiUrl}/${slug.join('/')}`)

	// if (result?.error === '404' || result?.message === 'Slug not Found') {

	//    return {

	//       redirect: {

	//          destination: '/404',

	//          permanent: true

	//       }

	//    }

	// }

	return {
		props: {
			// key: slug,

			result: result
		}
	}
}
