// vetandtech
const baseApiUrl = process.env.NEXT_PUBLIC_APP_ENV === 'dev' ? 'https://dev.web.dvmcentral.com/api/v2' : 'https://web.dvmcentral.com/api/v2'
const baseImgUrl = process.env.NEXT_PUBLIC_APP_ENV === 'dev' ? 'https://dev.web.dvmcentral.com' : 'https://web.dvmcentral.com'

// imgs path
const imgApiUrl = {
	products: {
		thumbnail: `${baseImgUrl}/up_data/products/images/thumbnails`,
		medium: `${baseImgUrl}/up_data/products/images/medium`,
		large: `${baseImgUrl}/up_data/products/images/large`,
		videos: {
			thumbnail: `${baseImgUrl}/up_data/products/videos/thumbnails`,

			images: `${baseImgUrl}/up_data/products/videos/images`
		},
		video: `${baseImgUrl}/up_data/products/videos`,

		files: `${baseImgUrl}/up_data/products/files`
	},
	categories: {
		thumbnail: `${baseImgUrl}/up_data/categories/thumbnails`,
		medium: `${baseImgUrl}/up_data/categories/medium`,
		large: `${baseImgUrl}/up_data/categories/large`
	},
	vendor: {
		header_banner: `${baseImgUrl}/up_data/vendors/header_image`,
		logo: `${baseImgUrl}/up_data/vendors/logo`
	},

	speakers: {
		img: `${baseImgUrl}/up_data/speakers`
	},

	webinars: {
		img: `${baseImgUrl}/up_data/webiners/images`,
		quiz: `${baseImgUrl}/up_data/webiners/quiz`
	},

	course: {
		img: `${baseImgUrl}/up_data/courses/thumbnails`
	},

	pets: {
		img: `${baseImgUrl}/up_data/pets-of-the-month/images`,
		vid: `${baseImgUrl}/up_data/pets-of-the-month/videos`,
		thumbnail: `${baseImgUrl}/up_data/pets-of-the-month/thumbnails`
	},
	pet_badges: {
		image: `${baseImgUrl}/up_data/pets-badges/images`
	},

	common_diseases: {
		img: `${baseImgUrl}/up_data/pet-diseases`
	},

	news: `${baseImgUrl}/up_data/news`,
	blog: `${baseImgUrl}/up_data/blog`,
	associations: `${baseImgUrl}/up_data/associations`,
	conferences: `${baseImgUrl}/up_data/shows`,
	profileImg: `${baseImgUrl}/storage`
}

// vetpro360
const vetProBaseApiUrl = process.env.NEXT_PUBLIC_APP_ENV === 'dev' ? 'https://dev-api.vetpro360.com/api' : 'https://api.vetpro360.com/api'
const vetProJobImgUrl = process.env.NEXT_PUBLIC_APP_ENV === 'dev' ? 'https://dev-hiring.vetpro360.com' : 'https://hiring.vetpro360.com'
const vetProImgUrl = process.env.NEXT_PUBLIC_APP_ENV === 'dev' ? 'https://dev-api.vetpro360.com' : 'https://api.vetpro360.com'

// vetpro imgs path
const vetProImgApiUrl = {
	jobs: {
		img: `${vetProJobImgUrl}/up_data/jobs/images`,
		header_img: `${vetProImgUrl}/up_data/vendors/header_image`,
		file: `${vetProImgUrl}/up_data/jobs/user`
	},
	vendor: {
		logo: `${vetProImgUrl}/up_data/vendors/logo`,
		header_img: `${vetProImgUrl}/up_data/vendors/header_image`
	},
	profileImg: `${vetProImgUrl}/storage`
}

export { baseApiUrl, imgApiUrl, vetProBaseApiUrl, vetProImgApiUrl }
