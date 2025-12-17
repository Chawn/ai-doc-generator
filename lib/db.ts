import Database from 'better-sqlite3';
import { join } from 'path';

// Create SQLite database
const dbPath = join(process.cwd(), 'documents.db');
const db = new Database(dbPath);

// Initialize schema
db.exec(`
  CREATE TABLE IF NOT EXISTS documents (
    id TEXT PRIMARY KEY,
    type TEXT NOT NULL,
    data TEXT NOT NULL,
    created_at INTEGER NOT NULL
  )
`);

export interface Document {
	id: string;
	type: string;
	data: any;
	createdAt: Date;
}

/**
 * Save a document to SQLite
 */
export function saveDocument(doc: { type: string; data: any }): string {
	const id = Math.random().toString(36).substring(7);
	const createdAt = Date.now();

	const stmt = db.prepare(`
    INSERT INTO documents (id, type, data, created_at)
    VALUES (?, ?, ?, ?)
  `);

	stmt.run(id, doc.type, JSON.stringify(doc.data), createdAt);

	return id;
}

/**
 * Get a document by ID
 */
export function getDocument(id: string): Document | null {
	const stmt = db.prepare('SELECT * FROM documents WHERE id = ?');
	const row = stmt.get(id) as any;

	if (!row) return null;

	return {
		id: row.id,
		type: row.type,
		data: JSON.parse(row.data),
		createdAt: new Date(row.created_at),
	};
}

/**
 * Get all documents
 */
export function getAllDocuments(): Document[] {
	const stmt = db.prepare('SELECT * FROM documents ORDER BY created_at DESC');
	const rows = stmt.all() as any[];

	return rows.map(row => ({
		id: row.id,
		type: row.type,
		data: JSON.parse(row.data),
		createdAt: new Date(row.created_at),
	}));
}

/**
 * Delete a document
 */
export function deleteDocument(id: string): boolean {
	const stmt = db.prepare('DELETE FROM documents WHERE id = ?');
	const result = stmt.run(id);
	return result.changes > 0;
}

// For backward compatibility (legacy code might use this)
export const DOCUMENT_STORE: Record<string, Document> = new Proxy(
	{},
	{
		get(target, prop) {
			if (typeof prop === 'string') {
				return getDocument(prop);
			}
			return undefined;
		},
	}
);
