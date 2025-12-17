import { generateDocumentWithGraph } from '@/lib/ai/graph';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
	try {
		const body = await req.json();
		const { type, ...formData } = body;

		if (!type) {
			return NextResponse.json(
				{ error: 'Document type is required' },
				{ status: 400 }
			);
		}

		// Use LangGraph workflow
		const result = await generateDocumentWithGraph(type, formData);

		return NextResponse.json({
			success: true,
			docId: result.documentId,
			data: result.data,
		});
	} catch (error) {
		console.error('Generation failed:', error);
		return NextResponse.json(
			{ error: 'Failed to generate document' },
			{ status: 500 }
		);
	}
}
