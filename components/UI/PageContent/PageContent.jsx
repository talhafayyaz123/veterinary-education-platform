import React from 'react'
import styles from './PageContent.module.css'

const PageContent = ({ content }) => {
	return <div className={`${styles.content_wrapper} dynamic-data`} dangerouslySetInnerHTML={{ __html: content }} />
}

export default PageContent
