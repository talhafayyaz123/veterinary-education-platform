import React from 'react'
import styles from './NewsBlogSearch.module.css'
import { LiteLoader } from '../../Loader/Loader'
import { baseApiUrl } from '../../../utils/config'
import axios from 'axios'

const NewsBlogSearch = ({ searchVal, loading, setloading, search_type, setsearchHasMoreData, setsearchCurrentPage, setsearchlastPage, setshowSearchData, setsearchData }) => {
	const searchApiHandler = async () => {
		if (searchVal?.current?.value?.trim().length > 0 || searchVal?.current?.value?.length > 0) {
			setloading(true)
			const res = await axios.get(`${baseApiUrl}/${search_type}-search?search=${searchVal?.current?.value}&page=1`)

			if (search_type === 'news') {
				setsearchData(res?.data?.news?.data)
				setsearchCurrentPage(res?.data?.news?.current_page)
				setsearchlastPage(res?.data?.news?.last_page)

				if (res?.data?.news?.data?.length > 0) {
					setsearchHasMoreData(true)
				} else {
					setsearchHasMoreData(true)
				}
			} else {
				setsearchData(res?.data?.blogs?.data)
				setsearchCurrentPage(res?.data?.blogs?.current_page)
				setsearchlastPage(res?.data?.blogs?.last_page)

				if (res?.data?.blogs?.data?.length > 0) {
					setsearchHasMoreData(true)
				} else {
					setsearchHasMoreData(false)
				}
			}

			setloading(false)
			setshowSearchData(true)
		} else {
			setTimeout(() => {
				setshowSearchData(false)
			}, 1000)
		}
	}

	return (
		<div className='sec-container'>
			<div className='sec-pt'>
				<div className={styles.search_container}>
					<div className={`${styles.search_wrapper} `}>
						<input ref={searchVal} className='gray-border' type='search' placeholder={`Search for ${search_type}...`} onChange={(e) => searchApiHandler(e)} />
						<div className={`${styles.search_wrapper_icon} secondary-btn transition`}>
							{loading ? (
								<LiteLoader />
							) : (
								<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='var(--white)'>
									<path strokeLinecap='round' strokeLinejoin='round' d='M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z' />
								</svg>
							)}
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}

export default NewsBlogSearch
