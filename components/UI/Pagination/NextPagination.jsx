import React from 'react'
import Pagination from '@etchteam/next-pagination'
import styles from './NextPagination.module.css'

const NextPagination = ({ total, sizes }) => {
	return (
		<div className={styles.pagination_wrapper}>
			<Pagination total={total} sizes={[sizes]} />
		</div>
	)
}

export default NextPagination
