export interface LegalContext {
	source: string;
	content: string;
}

const MOCK_KNOWLEDGE_BASE: Record<string, LegalContext[]> = {
	'company-reg': [
		{
			source: 'Civil and Commercial Code Book III',
			content:
				'Section 1012: A contract of partnership or company is a contract whereby two or more persons agree to unite for a common undertaking...',
		},
		{
			source: 'DBD Regulations 2024',
			content:
				'The memorandum of association must contain: (1) The name of the company, (2) The province where the registered office is...',
		},
	],
	'factory-setup': [
		{
			source: 'Factory Act B.E. 2535',
			content:
				'Section 5: "Factory" means a building, place, or vehicle which uses machinery from five horsepower or more...',
		},
		{
			source: 'Cosmetic Act B.E. 2558',
			content:
				'Manufacturers of cosmetics must comply with Good Manufacturing Practice (GMP) standards...',
		},
	],
};

export async function getLegalContext(
	docType: string,
	query: string
): Promise<LegalContext[]> {
	console.log(`[RAG] Retrieving context for: ${docType} - ${query}`);
	await new Promise(resolve => setTimeout(resolve, 500));

	return MOCK_KNOWLEDGE_BASE[docType] || [];
}
