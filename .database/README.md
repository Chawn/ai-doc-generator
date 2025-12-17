# SQLite Database

This directory contains the SQLite database file for document storage.

## File

- `documents.db` - Main database file (auto-created)

## Schema

```sql
CREATE TABLE documents (
  id TEXT PRIMARY KEY,
  type TEXT NOT NULL,
  data TEXT NOT NULL,
  created_at INTEGER NOT NULL
)
```

## Note

This file is gitignored. Database will be created automatically on first run.
