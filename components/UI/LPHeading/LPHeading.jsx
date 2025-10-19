import React from 'react'
import HeadingBoxes from '../../PageComponents/LandingPage/HeadingBoxes/HeadingBoxes'

const LPHeading = ({ className, smlHeading, mainHeading, spanHeading }) => {
	return (
		<div className={`${className} lp-heading-container`}>
			<h4 className='lp-sml-heading'>
				<div className='boxes'>
					<HeadingBoxes />
				</div>
				<span>{smlHeading}</span>
			</h4>
			<h2 className='lp-heading-wrapper'>
				{mainHeading}
				<span> {spanHeading}</span>
			</h2>
		</div>
	)
}

export default LPHeading
