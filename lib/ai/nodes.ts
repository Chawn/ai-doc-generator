import { DocumentGenerationStateType } from './state';
import { getLegalContext } from '@/lib/legal/rag';
import { getCompanyData } from '@/lib/erp/client';
import { generateObject } from 'ai';
import { openai } from '@ai-sdk/openai';
import { CompanyRegistrationSchema, FactoryLicenseSchema } from './schema';

/**
 * Node 1: Analyze incoming request and classify document type
 */
export async function analyzeRequest(
	state: DocumentGenerationStateType
): Promise<Partial<DocumentGenerationStateType>> {
	console.log('[Node: analyzeRequest] Processing:', state.documentType);

	// In future, use LLM to extract structured info from free text
	// For now, pass through
	return {
		needsMoreInfo: false,
		missingFields: [],
		retryCount: 0,
	};
}

/**
 * Node 2: Fetch legal context from RAG system
 */
export async function fetchLegalContext(
	state: DocumentGenerationStateType
): Promise<Partial<DocumentGenerationStateType>> {
	console.log('[Node: fetchLegalContext]', state.documentType);

	try {
		const contexts = await getLegalContext(
			state.documentType,
			state.userInput.context || ''
		);

		return {
			legalContexts: contexts,
		};
	} catch (error) {
		console.error('Failed to fetch legal context:', error);
		return {
			errorMessage: 'Failed to retrieve legal knowledge',
			legalContexts: [],
		};
	}
}

/**
 * Node 3: Fetch company data from ERP
 */
export async function fetchERPData(
	state: DocumentGenerationStateType
): Promise<Partial<DocumentGenerationStateType>> {
	console.log('[Node: fetchERPData]', state.userInput.companyName);

	try {
		const data = await getCompanyData(state.userInput.companyName);

		return {
			companyData: data,
		};
	} catch (error) {
		console.error('Failed to fetch ERP data:', error);
		return {
			errorMessage: 'Failed to retrieve company data',
			companyData: null,
		};
	}
}

/**
 * Node 4: Validate that we have all necessary data
 */
export async function validateData(
	state: DocumentGenerationStateType
): Promise<Partial<DocumentGenerationStateType>> {
	console.log('[Node: validateData]');

	const missing: string[] = [];

	if (!state.companyData) {
		missing.push('companyData');
	}

	if (!state.legalContexts || state.legalContexts.length === 0) {
		missing.push('legalContext');
	}

	return {
		needsMoreInfo: missing.length > 0,
		missingFields: missing,
	};
}

/**
 * Node 5: Generate structured document using LLM
 */
export async function generateStructuredDocument(
	state: DocumentGenerationStateType
): Promise<Partial<DocumentGenerationStateType>> {
	console.log('[Node: generateStructuredDocument]');

	const legalText = state.legalContexts
		.map(l => `[${l.source}]: ${l.content}`)
		.join('\n');

	const systemPrompt = `
    You are an expert legal consultant AI. Generate a structured JSON for a "${
			state.documentType
		}" document.
    
    --- LEGAL KNOWLEDGE ---
    ${legalText}
    -----------------------

    --- ERP COMPANY DATA ---
    ${JSON.stringify(state.companyData, null, 2)}
    ------------------------

    --- USER REQUEST ---
    ${JSON.stringify(state.userInput)}
    --------------------

    Rules:
    - Ensure all fields comply with the Legal Knowledge.
    - Preserve exact values from ERP Company Data.
    - Use standard placeholders for Thailand context if data is missing.
  `;

	try {
		// Select schema based on document type
		const schema =
			state.documentType === 'factory-setup'
				? FactoryLicenseSchema
				: CompanyRegistrationSchema;

		// Use real LLM if API key exists, otherwise mock
		const hasAPIKey = !!process.env.OPENAI_API_KEY;

		if (hasAPIKey) {
			const result = await generateObject({
				model: openai('gpt-4o'),
				schema,
				system: systemPrompt,
				prompt: 'Generate the document data.',
			});

			return {
				structuredData: result.object as any,
				errorMessage: null,
			};
		} else {
			// Mock response based on type
			console.log('[Mock Mode] Generating mock structured data...');
			await new Promise(r => setTimeout(r, 1500));

			if (state.documentType === 'factory-setup') {
				return {
					structuredData: {
						title: 'Factory License Application',
						factoryName: state.userInput.companyName || 'Factory Name',
						licenseNumber: 'FL-2024-001',
						productType: state.userInput.context || 'Soap Manufacturing',
						location: state.companyData?.address || 'Bang Pu Industrial Estate',
						area: 500,
						machineryPower: 50,
						workerCount: 30,
						environmentalCompliance:
							'EIA approved per Ministry of Industry regulations',
						safetyMeasures: [
							'Fire suppression system installed',
							'Emergency exits clearly marked',
							'Personal protective equipment provided',
							'Annual safety training conducted',
						],
						requiredPermits: [
							'Factory Act License (Ror.Ngor.4)',
							'Environmental Impact Assessment',
							'Building Permit',
							'Fire Safety Certificate',
						],
						estimatedFees: 15000,
						legalNotes:
							'Compliant with Factory Act B.E. 2535 and Cosmetic Act B.E. 2558',
					},
					errorMessage: null,
				};
			}

			// Default: Company Registration
			return {
				structuredData: {
					title: 'Memorandum of Association',
					companyName: state.companyData?.name || state.userInput.companyName,
					registrationNumber: 'Temp-2024-001',
					date: new Date().toISOString().split('T')[0],
					objectives: state.companyData?.objectives || [
						'To conduct general business',
					],
					capital: state.companyData?.capital || 1000000,
					directors: state.companyData?.directors || ['Director Name'],
					shareholders: state.companyData?.shareholders || [],
					officeAddress: state.companyData?.address || 'Bangkok',
					legalNotes:
						'Compliant with Section 1012 of Civil and Commercial Code.',
				},
				errorMessage: null,
			};
		}
	} catch (error) {
		console.error('LLM generation failed:', error);

		// Retry logic
		if (state.retryCount < 2) {
			return {
				errorMessage: 'Generation failed, retrying...',
				retryCount: state.retryCount + 1,
			};
		}

		return {
			errorMessage: 'Failed to generate document after retries',
			structuredData: null,
		};
	}
}

/**
 * Node 6: Save document to database
 */
export async function saveDocument(
	state: DocumentGenerationStateType
): Promise<Partial<DocumentGenerationStateType>> {
	console.log('[Node: saveDocument]');

	const { saveDocument: saveDocToDB } = await import('@/lib/db');

	const docId = saveDocToDB({
		type: state.documentType,
		data: state.structuredData,
	});

	return {
		documentId: docId,
	};
}

/**
 * Conditional edge: Should we retry generation?
 */
export function shouldRetry(state: DocumentGenerationStateType): string {
	if (state.errorMessage && state.retryCount < 2) {
		return 'retry';
	}

	if (state.structuredData) {
		return 'save';
	}

	return 'error';
}

/**
 * Conditional edge: Do we have enough data?
 */
export function hasRequiredData(state: DocumentGenerationStateType): string {
	if (state.needsMoreInfo) {
		return 'error';
	}

	return 'generate';
}
