import { generateObject } from 'ai';
import { openai } from '@ai-sdk/openai'; // In real app, configure provider
import { z } from 'zod';
import { CompanyRegistrationSchema } from './schema';
import { getLegalContext } from '@/lib/legal/rag';
import { getCompanyData } from '@/lib/erp/client';

// For demo, we might mock the LLM response if no API key is present,
// but let's assume valid setup or handle error gracefully.
// Since we don't have an API key, I will wrap this to return mock if it fails
// or I can use a MockModel from 'ai/test' if available, but simplest is to just implemented the logic
// and comment out the actual call for the "Demo Mode" if key is missing.

export async function generateDocumentAgent(docType: string, formData: any) {
	console.log('Agent started for:', docType);

	// 1. Fetch Context
	const legalContext = await getLegalContext(docType, formData.context || '');
	const legalText = legalContext
		.map(l => `[${l.source}]: ${l.content}`)
		.join('\n');

	// 2. Fetch ERP Data
	// Extract company name from formData.
	// In a real agent, the LLM might decide which company to fetch,
	// but here we are explicit for control.
	const companyData = await getCompanyData(formData.companyName);

	// 3. Generate Content
	const systemPrompt = `
    You are an expert legal consultant AI. Your task is to generate a structured JSON object for a "${docType}" document.
    
    Use the following Context:
    
    --- LEGAL KNOWLEDGE ---
    ${legalText}
    -----------------------

    --- ERP COMPANY DATA ---
    ${JSON.stringify(companyData, null, 2)}
    ------------------------

    --- USER REQUEST ---
    ${JSON.stringify(formData)}
    --------------------

    Rules:
    - Ensure all fields comply with the Legal Knowledge.
    - specific values from ERP Company Data must be preserved (Capital, Directors, etc.).
    - If data is missing, reasonably infer it or use standard placeholders suitable for Thailand context.
  `;

	// NOTE: In a real environment with API Key:
	/*
  const result = await generateObject({
    model: openai('gpt-4o'),
    schema: CompanyRegistrationSchema,
    system: systemPrompt,
    prompt: 'Generate the company registration document data.',
  });
  return result.object;
  */

	// MOCK RETURN for Demo (since we don't have OPENAI_API_KEY)
	console.log('Mocking AI response...');
	await new Promise(r => setTimeout(r, 1500)); // Simulate think time

	return {
		title: 'Memorandum of Association',
		companyName: companyData?.name || formData.companyName,
		registrationNumber: 'Temp-2024-001',
		date: new Date().toISOString().split('T')[0],
		objectives: companyData?.objectives || ['To conduct general business'],
		capital: companyData?.capital || 1000000,
		directors: companyData?.directors || ['Director Name'],
		shareholders: companyData?.shareholders || [],
		officeAddress: companyData?.address || 'Bangkok',
		legalNotes: 'Compliant with Section 1012 of Civil and Commercial Code.',
	};
}
