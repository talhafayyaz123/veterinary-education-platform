import React from 'react'
import AboutUs from '../components/PageComponents/LandingPage/AboutUs/AboutUs'
import MetaTags from '../components/UI/MetaTags/MetaTags'

const aboutus = () => {
	return (
		<>
			<MetaTags title='About Us | Vet and Tech' description='A vet learning platform where everyone related to the veterinary field can get veterinary-related assistance, educational resources, webinars and surgery guides.' keywords='' />
			<AboutUs />
		</>
	)
}

export default aboutus
