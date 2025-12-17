import { StateGraph, END } from '@langchain/langgraph';
import { DocumentGenerationState } from './state';
import {
	analyzeRequest,
	fetchLegalContext,
	fetchERPData,
	validateData,
	generateStructuredDocument,
	saveDocument,
	shouldRetry,
	hasRequiredData,
} from './nodes';

/**
 * Document Generation Graph
 *
 * Flow:
 * 1. analyzeRequest → Check if we understand the request
 * 2. fetchLegalContext → Get relevant laws/regulations
 * 3. fetchERPData → Get company information
 * 4. validateData → Ensure we have everything needed
 * 5. [Conditional] → If missing data, return error
 * 6. generateStructuredDocument → Use LLM to create structured output
 * 7. [Conditional] → If failed, retry (max 2 times)
 * 8. saveDocument → Persist to database
 * 9. END → Return document ID
 */
export function createDocumentGenerationGraph() {
	const workflow = new StateGraph(DocumentGenerationState)
		// Add all nodes
		.addNode('analyze', analyzeRequest)
		.addNode('fetchLegal', fetchLegalContext)
		.addNode('fetchERP', fetchERPData)
		.addNode('validate', validateData)
		.addNode('generate', generateStructuredDocument)
		.addNode('save', saveDocument)

		// Define edges (workflow transitions)
		.addEdge('__start__', 'analyze')
		.addEdge('analyze', 'fetchLegal')
		.addEdge('fetchLegal', 'fetchERP')
		.addEdge('fetchERP', 'validate')

		// Conditional: proceed to generate or error
		.addConditionalEdges('validate', hasRequiredData, {
			generate: 'generate',
			error: END,
		})

		// Conditional: retry on failure or save on success
		.addConditionalEdges('generate', shouldRetry, {
			retry: 'generate', // Loop back to retry
			save: 'save',
			error: END,
		})

		.addEdge('save', END);

	return workflow.compile();
}

/**
 * Main entry point for document generation
 * This replaces the old generateDocumentAgent function
 */
export async function generateDocumentWithGraph(
	docType: string,
	formData: any
) {
	console.log('🚀 Starting LangGraph workflow for:', docType);

	const graph = createDocumentGenerationGraph();

	const initialState = {
		documentType: docType,
		userInput: formData,
		legalContexts: [],
		companyData: null,
		structuredData: null,
		documentId: null,
		needsMoreInfo: false,
		missingFields: [],
		errorMessage: null,
		retryCount: 0,
	};

	const result = await graph.invoke(initialState);

	console.log('✅ Graph execution completed');

	if (result.errorMessage) {
		throw new Error(result.errorMessage);
	}

	return {
		documentId: result.documentId,
		data: result.structuredData,
	};
}
