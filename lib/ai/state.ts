import { Annotation } from '@langchain/langgraph';
import { CompanyData } from '@/lib/erp/client';
import { LegalContext } from '@/lib/legal/rag';

/**
 * State Schema for Document Generation Workflow
 * This represents all the data that flows through the graph
 */
export const DocumentGenerationState = Annotation.Root({
	// Input from user
	documentType: Annotation<string>,
	userInput: Annotation<Record<string, any>>,

	// Retrieved data
	legalContexts: Annotation<LegalContext[]>,
	companyData: Annotation<CompanyData | null>,

	// Generated outputs
	structuredData: Annotation<Record<string, any> | null>,
	documentId: Annotation<string | null>,

	// Workflow control
	needsMoreInfo: Annotation<boolean>,
	missingFields: Annotation<string[]>,
	errorMessage: Annotation<string | null>,
	retryCount: Annotation<number>,
});

export type DocumentGenerationStateType = typeof DocumentGenerationState.State;
