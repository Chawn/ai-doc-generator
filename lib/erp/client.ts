export interface CompanyData {
	name: string;
	description: string;
	address: string;
	directors: string[];
	capital: number;
	shareholders: { name: string; shares: number }[];
	objectives: string[];
}

// Mock Database
const MOCK_DB: Record<string, CompanyData> = {
	'Acme Soap Factory': {
		name: 'Acme Soap Factory Co., Ltd.',
		description: 'Manufacturer of organic soaps and cosmetics.',
		address: '123 Bang Pu Industrial Estate, Samut Prakan',
		directors: ['John Doe', 'Jane Smith'],
		capital: 1000000,
		shareholders: [
			{ name: 'John Doe', shares: 6000 },
			{ name: 'Jane Smith', shares: 4000 },
		],
		objectives: [
			'To manufacture and distribute cosmetic products.',
			'To import and export raw materials for soap production.',
		],
	},
};

export async function getCompanyData(
	name: string
): Promise<CompanyData | null> {
	console.log(`[ERP] Fetching data for: ${name}`);
	// Simulate API latency
	await new Promise(resolve => setTimeout(resolve, 800));

	// Fuzzy match or exact match
	const key = Object.keys(MOCK_DB).find(k =>
		k.toLowerCase().includes(name.toLowerCase())
	);

	if (key) {
		return MOCK_DB[key];
	}

	// Return dummy data if not found for demo purposes
	return {
		name: name,
		description: 'General Trading Company',
		address: '999 Sukhumvit Road, Bangkok',
		directors: ['Somchai Jai-dee'],
		capital: 100000,
		shareholders: [{ name: 'Somchai Jai-dee', shares: 1000 }],
		objectives: ['To carry out general business per standard objectives.'],
	};
}
