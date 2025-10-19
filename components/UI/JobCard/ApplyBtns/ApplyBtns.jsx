import React, { useEffect, useState } from 'react'
import styles from './ApplyBtns.module.css'
import Link from 'next/link'

const ApplyBtns = ({ session, jobdata, jobAppliedIds, jobModalHandler, status }) => {
	const [jobApplied, setjobApplied] = useState(false)

	useEffect(() => {
		const appliedJob = jobAppliedIds?.find((job) => job == jobdata?.id)

		setjobApplied(appliedJob !== undefined ? true : false)
	}, [jobAppliedIds])

	return (
		status !== 'loading' &&
		(session?.id ? (
			// session?.user_type === 'applicant' &&
			!jobApplied ? (
				jobdata?.next_step === 'profile-complete' ? (
					<button className={`gradient-btn ${styles.apply_btn} sml-btn white-color`} onClick={() => jobModalHandler(jobdata)}>
						<svg width={16} height={16} viewBox='0 0 16 16' fill='none' xmlns='http://www.w3.org/2000/svg'>
							<g clipPath='url(#clip0_502_88)'>
								<g clipPath='url(#clip1_502_88)'>
									<path
										d='M9.33333 15.3333C9.33333 15.7013 9.03467 16 8.66667 16H0.666667C0.298667 16 0 15.7013 0 15.3333C0 12.756 2.08933 10.6667 4.66667 10.6667C7.244 10.6667 9.33333 12.756 9.33333 15.3333ZM4.66667 4C3.194 4 2 5.194 2 6.66667C2 8.13933 3.194 9.33333 4.66667 9.33333C6.13933 9.33333 7.33333 8.13933 7.33333 6.66667C7.33333 5.194 6.13933 4 4.66667 4ZM16 3.33333V8.66667C16 10.5073 14.5073 12 12.6667 12H9.64933C9.01933 11.0627 8.13267 10.3113 7.09 9.84867C8.048 9.118 8.66667 7.96467 8.66667 6.66667C8.66667 4.45733 6.876 2.66667 4.66667 2.66667C3.944 2.66667 3.26533 2.85867 2.68067 3.194C2.75533 1.422 4.21 0 6 0H12.6667C14.5073 0 16 1.49267 16 3.33333ZM13.3333 10C13.3333 9.63133 13.0347 9.33333 12.6667 9.33333H10.3333C9.96533 9.33333 9.66667 9.63133 9.66667 10C9.66667 10.3687 9.96533 10.6667 10.3333 10.6667H12.6667C13.0347 10.6667 13.3333 10.3687 13.3333 10Z'
										fill='white'
									/>
								</g>
							</g>
							<defs>
								<clipPath id='clip0_502_88'>
									<rect width={16} height={16} fill='white' />
								</clipPath>
								<clipPath id='clip1_502_88'>
									<rect width={16} height={16} fill='white' />
								</clipPath>
							</defs>
						</svg>
						Apply
					</button>
				) : (
					<Link href={`/${jobdata?.next_step}`}>
						<a>
							<button className={`gradient-btn ${styles.apply_btn} sml-btn white-color`}>
								<svg width={16} height={16} viewBox='0 0 16 16' fill='none' xmlns='http://www.w3.org/2000/svg'>
									<g clipPath='url(#clip0_502_88)'>
										<g clipPath='url(#clip1_502_88)'>
											<path
												d='M9.33333 15.3333C9.33333 15.7013 9.03467 16 8.66667 16H0.666667C0.298667 16 0 15.7013 0 15.3333C0 12.756 2.08933 10.6667 4.66667 10.6667C7.244 10.6667 9.33333 12.756 9.33333 15.3333ZM4.66667 4C3.194 4 2 5.194 2 6.66667C2 8.13933 3.194 9.33333 4.66667 9.33333C6.13933 9.33333 7.33333 8.13933 7.33333 6.66667C7.33333 5.194 6.13933 4 4.66667 4ZM16 3.33333V8.66667C16 10.5073 14.5073 12 12.6667 12H9.64933C9.01933 11.0627 8.13267 10.3113 7.09 9.84867C8.048 9.118 8.66667 7.96467 8.66667 6.66667C8.66667 4.45733 6.876 2.66667 4.66667 2.66667C3.944 2.66667 3.26533 2.85867 2.68067 3.194C2.75533 1.422 4.21 0 6 0H12.6667C14.5073 0 16 1.49267 16 3.33333ZM13.3333 10C13.3333 9.63133 13.0347 9.33333 12.6667 9.33333H10.3333C9.96533 9.33333 9.66667 9.63133 9.66667 10C9.66667 10.3687 9.96533 10.6667 10.3333 10.6667H12.6667C13.0347 10.6667 13.3333 10.3687 13.3333 10Z'
												fill='white'
											/>
										</g>
									</g>
									<defs>
										<clipPath id='clip0_502_88'>
											<rect width={16} height={16} fill='white' />
										</clipPath>
										<clipPath id='clip1_502_88'>
											<rect width={16} height={16} fill='white' />
										</clipPath>
									</defs>
								</svg>
								Apply
							</button>
						</a>
					</Link>
				)
			) : (
				<button className={`gray-bg gray-color ${styles.applied_btn} sml-btn`}>Applied</button>
			)
		) : (
			<Link href='/auth/signin'>
				<a>
					<button className={`gradient-btn sml-btn ${styles.apply_btn}`}>Sign in to Apply</button>
				</a>
			</Link>
		))
	)
}

export default ApplyBtns
