import { defaultAuthor, siteBaseUrl, siteTitle } from '#lib/config.ts';
import { jobs } from './jobs';
import { description } from './meta';

const [currentEmployer] = jobs;
const [currentPosition] = currentEmployer.positions;
const isCurrent = !currentPosition.dateEnd;

export const personId = `${siteBaseUrl}/#person`;

export const person = {
	'@type': 'Person',
	'@id': personId,
	name: defaultAuthor,
	url: `${siteBaseUrl}/`,
	description,
	...(isCurrent && {
		jobTitle: currentPosition.jobTitle,
		worksFor: {
			'@type': 'Organization',
			name: currentEmployer.company,
			url: new URL(currentEmployer.url).origin
		}
	}),
	address: {
		'@type': 'PostalAddress',
		addressLocality: 'Hamburg',
		addressCountry: 'DE'
	},
	sameAs: [
		'https://www.linkedin.com/in/hendrikharlichs',
		'https://github.com/hendrikmitk',
		'https://mas.to/@hendrik'
	]
};

export const homeStructuredData = {
	'@context': 'https://schema.org',
	'@graph': [
		{
			'@type': 'WebSite',
			'@id': `${siteBaseUrl}/#website`,
			name: siteTitle,
			url: `${siteBaseUrl}/`,
			description,
			inLanguage: 'en',
			publisher: { '@id': personId }
		},
		person
	]
};
