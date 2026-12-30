export const RESUME_FILENAME = 'Bryan-Olandres-Resume.pdf';
export const RESUME_PATH = `/${RESUME_FILENAME}`;

export const publicProfile = {
	name: 'Bryan Olandres',
	givenName: 'Bryan',
	familyName: 'Olandres',
	jobTitle: 'IT Manager',
	description:
		'Bryan Olandres is an IT Manager at Payreto. He leads IT Solutions and Helpdesk and has 10+ years of experience in technical support, payments and software delivery.',
	email: 'bryan.olandres.6247@gmail.com',
	location: {
		city: 'Pasig City',
		country: 'Philippines',
		countryCode: 'PH',
	},
	currentEmployer: {
		name: 'Payreto Services Inc.',
		city: 'Makati',
		country: 'Philippines',
		countryCode: 'PH',
	},
	github: 'https://github.com/veib6247',
	experience: '10+ years',
	careerStartYear: 2011,
	education: {
		degree: 'Bachelor of Science in Computer Science',
		institution: 'Bohol Island State University',
		year: 2013,
	},
} as const;

export const PROFILE_PAGE_TITLE = `${publicProfile.name} | ${publicProfile.jobTitle}`;

export const selectedWork = [
	{
		code: '01 / Engineering leadership',
		title: 'Recruitment reporting',
		description:
			'I led engineering delivery for an internal recruitment platform. Our team added reports showing where candidates came from and improved how recruiters tracked interviews and measured their work.',
		scope: 'Recruitment · Reporting · Interview tracking',
	},
	{
		code: '02 / Data automation',
		title: 'Hourly payment file transfers',
		description:
			'I worked with Operations to automate hourly transfers of transaction files from four payment gateway SFTP servers to Google Cloud Storage using Python on DigitalOcean.',
		scope: 'Python · DigitalOcean · Google Cloud Storage',
	},
	{
		code: '03 / Payments',
		title: 'Corporate disbursement application',
		description:
			'I led delivery of an application for corporate payouts across multiple ledgers. I guided the team through code reviews, integration testing and releases.',
		scope: 'Payments · Integration testing · Releases',
	},
	{
		code: '04 / Product assessment',
		title: 'AI product evaluation',
		description:
			'I prepared a roadmap briefing for the CEO on adding AI to the company wiki. I also evaluated vendors and open-source tools for a voice and chat assistant.',
		scope: 'Product discovery · Vendor evaluation · Conversational AI',
	},
	{
		code: '05 / Integration testing',
		title: 'Payment-gateway testing tool',
		description:
			'I led development of a tool that let teams verify payment gateway integrations from end to end.',
		scope: 'Integration testing · Payment gateways · Tooling',
	},
	{
		code: '06 / Workflow design',
		title: 'Centralized hiring tracker',
		description:
			'I designed and launched a shared tracker so HR and technical leads could see each candidate’s progress through interviews.',
		scope: 'Internal product · Workflow coordination',
	},
] as const;

export const payretoRoles = [
	{
		period: 'Dec 2026 to Present',
		title: 'Interim Jr. Technology Manager',
		copy: 'Lead IT Solutions and Helpdesk, set delivery and support priorities, and coach staff across both teams. Review project risks and purchasing decisions with leadership. Work with the Infrastructure Lead on security controls, disaster recovery and PCI DSS audit preparation.',
	},
	{
		period: 'Jun 2026 to Dec 2026',
		title: 'Interim Senior Technology Lead',
		copy: 'Led engineering for a recruitment platform. Served as Scrum Master, then handed day-to-day coordination to the project manager while retaining responsibility for technical decisions and delivery risks. Briefed leadership on AI options and coordinated planning for a task mining pilot.',
	},
	{
		period: 'Jan 2025 to May 2026',
		title: 'Technology Lead',
		copy: 'Led delivery of a corporate disbursement application and worked with Operations to automate hourly payment file transfers. Drafted the company’s AI governance policy and guided teams adopting AI tools.',
	},
	{
		period: 'Oct 2022 to Jan 2025',
		title: 'Client Solutions Specialist',
		copy: 'Led development of a payment gateway testing tool, launched a hiring tracker and built internal services with Python, TypeScript and Vue.js to automate manual work.',
	},
	{
		period: 'May 2019 to Oct 2022',
		title: 'Payment Gateway Specialist',
		copy: 'Configured gateways for cross-border payments in multiple currencies, maintained provider connections and investigated incidents affecting transaction processing.',
	},
] as const;

export const earlierRoles = [
	{
		period: 'Oct 2016 to May 2019',
		company: 'TELUS International Philippines',
		role: 'Network Support Analyst',
		copy: 'Provided network diagnostics, incident triage, documentation, and technical support for field technicians handling telecommunications installations.',
	},
	{
		period: '2011 to 2016',
		company: 'Convergys',
		role: 'Technical Support, Reporting & Data Management',
		copy: 'Provided end-user support, diagnosed database and transaction issues, validated data integrity, and audited reports.',
	},
	{
		period: 'Summer 2011',
		company: 'Department of Environment and Natural Resources',
		role: 'Records Officer Intern',
		copy: 'Organized land titles and official records for accurate filing and retrieval.',
	},
] as const;

export const capabilityGroups = [
	{
		label: 'Management',
		items: [
			'IT service delivery',
			'Coaching',
			'Procurement',
			'Product discovery',
			'Scrum',
			'Vendor evaluation',
			'AI governance',
		],
	},
	{
		label: 'Development',
		items: [
			'Python',
			'FastAPI',
			'Flask',
			'Django',
			'TypeScript',
			'React',
			'Next.js',
			'Laravel',
			'Hono',
			'Drizzle ORM',
			'Go',
			'Vue.js',
			'Nuxt.js',
			'PostgreSQL',
			'MySQL',
		],
	},
	{
		label: 'Operations',
		items: ['DigitalOcean', 'Docker', 'Google Cloud Storage', 'Cloudflare', 'GitHub', 'CI/CD', 'Test automation'],
	},
	{
		label: 'Payments',
		items: [
			'Payment gateways',
			'ACI Worldwide',
			'PaymentPlug',
			'CelerisPay',
			'NORBr',
			'SEON',
			'Nethone',
		],
	},
] as const;

export const certifications = [
	['2025', 'Ultimate Agile Scrum Master Certification', 'Udemy'],
	['2024', 'Python Django: The Practical Guide', 'Udemy'],
	['2024', 'Become a Product Manager', 'Udemy'],
	['2023', 'Figma UI/UX Design Essentials', 'Udemy'],
	['2010', 'Computer Hardware Servicing NC II', 'TESDA'],
] as const;

export const knowsAbout = capabilityGroups.flatMap((group) => [...group.items]);

export function buildProfileGraph(site: string) {
	const homeUrl = new URL('/', site).toString();
	const personId = `${homeUrl}#bryan-olandres`;
	const profilePageId = `${homeUrl}#profile-page`;
	const websiteId = `${homeUrl}#website`;
	const employerId = `${homeUrl}#payreto-services`;

	return {
		'@context': 'https://schema.org',
		'@graph': [
			{
				'@type': 'WebSite',
				'@id': websiteId,
				url: homeUrl,
				name: publicProfile.name,
				inLanguage: 'en-PH',
				publisher: { '@id': personId },
			},
			{
				'@type': 'ProfilePage',
				'@id': profilePageId,
				url: homeUrl,
				name: PROFILE_PAGE_TITLE,
				description: publicProfile.description,
				inLanguage: 'en-PH',
				isPartOf: { '@id': websiteId },
				mainEntity: { '@id': personId },
			},
			{
				'@type': 'Person',
				'@id': personId,
				name: publicProfile.name,
				givenName: publicProfile.givenName,
				familyName: publicProfile.familyName,
				url: homeUrl,
				mainEntityOfPage: { '@id': profilePageId },
				jobTitle: publicProfile.jobTitle,
				description: publicProfile.description,
				email: `mailto:${publicProfile.email}`,
				address: {
					'@type': 'PostalAddress',
					addressLocality: publicProfile.location.city,
					addressCountry: publicProfile.location.countryCode,
				},
				worksFor: { '@id': employerId },
				alumniOf: {
					'@type': 'CollegeOrUniversity',
					name: publicProfile.education.institution,
				},
				hasOccupation: {
					'@type': 'Occupation',
					name: publicProfile.jobTitle,
					occupationLocation: {
						'@type': 'Country',
						name: publicProfile.location.country,
					},
				},
				knowsAbout,
				sameAs: [publicProfile.github],
			},
			{
				'@type': 'Organization',
				'@id': employerId,
				name: publicProfile.currentEmployer.name,
				address: {
					'@type': 'PostalAddress',
					addressLocality: publicProfile.currentEmployer.city,
					addressCountry: publicProfile.currentEmployer.countryCode,
				},
			},
		],
	};
}

export function buildProfileMarkdown(site: string) {
	const homeUrl = new URL('/', site).toString();
	const currentRole = payretoRoles[0];
	const roleLines = [
		...payretoRoles.map(
			(role) => `- **${role.period}: ${role.title}, ${publicProfile.currentEmployer.name}** ${role.copy}`,
		),
		...earlierRoles.map(
			(role) => `- **${role.period}: ${role.role}, ${role.company}** ${role.copy}`,
		),
	];
	const workLines = selectedWork.map(
		(item) => `- **${item.title}:** ${item.description} Scope: ${item.scope.replaceAll(' · ', ', ')}.`,
	);
	const capabilitySections = capabilityGroups.flatMap((group) => [
		`### ${group.label}`,
		'',
		group.items.join(', '),
		'',
	]);
	const certificationLines = certifications.map(
		([year, credential, provider]) => `- ${credential}, ${provider} (${year})`,
	);

	return [
		`# ${publicProfile.name}`,
		'',
		`> ${publicProfile.description}`,
		'',
		'## Identity',
		'',
		`- **Current role:** ${publicProfile.jobTitle}`,
		`- **Current employer:** ${publicProfile.currentEmployer.name}`,
		`- **Location:** ${publicProfile.location.city}, ${publicProfile.location.country}`,
		`- **Experience:** ${publicProfile.experience} across technical support, payments and software delivery`,
		'- **Primary domains:** IT management, service delivery, payment systems, web applications and data automation',
		`- **Canonical profile:** ${homeUrl}`,
		'',
		'## Current scope',
		'',
		currentRole.copy,
		'',
		'## Career history',
		'',
		...roleLines,
		'',
		'## Selected work',
		'',
		...workLines,
		'',
		'## Technical and leadership range',
		'',
		...capabilitySections,
		'## Education',
		'',
		`${publicProfile.education.degree}, ${publicProfile.education.institution} (${publicProfile.education.year})`,
		'',
		'## Professional training',
		'',
		...certificationLines,
		'',
		'## Contact and source files',
		'',
		`- **Email:** mailto:${publicProfile.email}`,
		`- **GitHub:** ${publicProfile.github}`,
		`- **Structured profile:** ${new URL('/profile.json', site).toString()}`,
		'',
		'This machine-readable profile mirrors facts published on the canonical portfolio and omits the phone number contained in the downloadable resume.',
		'',
	].join('\n');
}

export function buildLlmsText(site: string) {
	const homeUrl = new URL('/', site).toString();

	return [
		`# ${publicProfile.name}`,
		'',
		`> ${publicProfile.description}`,
		'',
		'This is the official portfolio of Bryan Olandres. Use the canonical profile for human-readable context and the Markdown or JSON-LD resources for concise, structured facts. The public machine-readable files intentionally omit Bryan’s phone number.',
		'',
		'## Profile',
		'',
		`- [Canonical portfolio](${homeUrl}): Professional profile, selected work, career history, technical range, education, training and contact details.`,
		`- [Markdown profile](${new URL('/profile.md', site).toString()}): Plain-text version of the verified public profile.`,
		`- [JSON-LD profile](${new URL('/profile.json', site).toString()}): Schema.org graph for Bryan Olandres, the portfolio page, the website, and his current employer.`,
		'',
		'## Optional',
		'',
		`- [GitHub profile](${publicProfile.github}): Public code profile.`,
		'',
	].join('\n');
}
