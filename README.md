# Auto-Consultant Document Generator

AI-powered legal document generation system with LangGraph workflow orchestration, designed to scale from 1 to 100+ document types.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open browser
open http://localhost:3000
```

## ✨ Features

- **🎨 Premium UI**: Modern glassmorphism design with dark mode
- **🤖 LangGraph Workflows**: Stateful, scalable document generation
- **📄 Multi-Document Support**: Company Registration, Factory License, and more
- **⚖️ Legal RAG**: Context-aware compliance checking
- **🔗 ERP Integration**: Auto-fetch company data from ERPNext
- **📱 Real-time PDF**: Live document preview and download

## 📁 Project Structure

```
ai-doc-generator/
├── app/                          # Next.js App Router
│   ├── page.tsx                  # Dashboard
│   ├── documents/
│   │   ├── new/                  # Document wizard
│   │   └── [id]/                 # PDF preview
│   └── api/
│       └── generate-document/    # Generation API
├── lib/
│   ├── ai/
│   │   ├── state.ts              # LangGraph state schema
│   │   ├── nodes.ts              # 6 workflow nodes
│   │   ├── graph.ts              # Graph compilation ⭐
│   │   └── schema.ts             # Zod schemas
│   ├── erp/
│   │   └── client.ts             # ERPNext connector
│   ├── legal/
│   │   └── rag.ts                # Legal knowledge retrieval
│   └── pdf/templates/
│       ├── CompanyRegistrationTemplate.tsx
│       └── FactoryLicenseTemplate.tsx
├── components/ui/                # Reusable UI components
└── docs/                         # Documentation
```

## 🔄 LangGraph Workflow

```
START → analyze → fetchLegal → fetchERP → validate
                                              ↓
                                         [Has Data?]
                                              ↓
                                         generate (with retry)
                                              ↓
                                           save → END
```

See [docs/LANGGRAPH_ARCHITECTURE.md](docs/LANGGRAPH_ARCHITECTURE.md) for details.

## 🎯 Supported Document Types

| Type                 | ID                 | Template | Schema |
| -------------------- | ------------------ | -------- | ------ |
| Company Registration | `company-reg`      | ✅       | ✅     |
| Factory License      | `factory-setup`    | ✅       | ✅     |
| General Contract     | `general-contract` | 🚧       | 🚧     |

**Adding new types is easy**: Just add a schema and template!

## 🧪 How to Test

### Test Company Registration

1. Go to `http://localhost:3000`
2. Click "Company Registration"
3. Enter company name: `Acme Soap Factory`
4. Click "Generate Document"
5. View generated PDF

### Test Factory License

1. Click "Factory Setup"
2. Enter factory name and context
3. Watch LangGraph workflow in console
4. Download PDF

### Console Output Example

```
🚀 Starting LangGraph workflow for: factory-setup
[Node: analyzeRequest] Processing: factory-setup
[Node: fetchLegalContext] factory-setup
[RAG] Retrieving context for: factory-setup
[Node: fetchERPData] Acme Factory
[Node: validateData]
[Node: generateStructuredDocument]
[Mock Mode] Generating mock structured data...
[Node: saveDocument]
✅ Graph execution completed
```

## 🛠️ Tech Stack

- **Frontend**: Next.js 15, TypeScript, Vanilla CSS
- **AI**: LangGraph, Vercel AI SDK, OpenAI
- **PDF**: @react-pdf/renderer
- **Validation**: Zod
- **Icons**: Lucide React

## 📚 Documentation

- [IMPLEMENTATION_PLAN.md](IMPLEMENTATION_PLAN.md) - Full architecture and setup guide
- [docs/LANGGRAPH_ARCHITECTURE.md](docs/LANGGRAPH_ARCHITECTURE.md) - LangGraph deep dive
- [LANGGRAPH_MIGRATION.md](LANGGRAPH_MIGRATION.md) - Migration summary

## 🔑 Environment Variables

```bash
# .env.local (optional for demo)
OPENAI_API_KEY=sk-...           # For real AI generation
ERPNEXT_URL=https://...         # Your ERPNext instance
ERPNEXT_API_KEY=...             # ERPNext API token
```

**Note**: System works in mock mode without API keys for demo purposes.

## 🎓 Adding a New Document Type

### 1. Define Schema (`lib/ai/schema.ts`)

```typescript
export const TaxFormSchema = z.object({
  taxId: z.string(),
  revenue: z.number(),
  // ...
});
```

### 2. Create PDF Template (`lib/pdf/templates/TaxFormTemplate.tsx`)

```tsx
export const TaxFormTemplate = ({ data }) => (
  <Document>
    <Page>
      <Text>{data.taxId}</Text>
    </Page>
  </Document>
);
```

### 3. Update Node Logic (`lib/ai/nodes.ts`)

```typescript
const schema =
  state.documentType === "tax-form" ? TaxFormSchema : CompanyRegistrationSchema;
```

### 4. Add to Dashboard (`app/page.tsx`)

```typescript
{
  id: 'tax-form',
  title: 'Tax Filing Form',
  icon: FileText,
}
```

Done! 🎉

## 🐛 Troubleshooting

### Build fails

```bash
rm -rf .next node_modules
npm install
npm run build
```

### PDF not showing

- Check browser console for errors
- Ensure data structure matches schema
- Try different browser (Chrome recommended)

### LangGraph execution stuck

- Check console logs for node errors
- Verify ERP/RAG mock data
- Ensure retry count < 2

## 🚀 Deployment

```bash
# Build production
npm run build

# Deploy to Vercel
vercel deploy

# Or use Docker
docker build -t ai-doc-generator .
docker run -p 3000:3000 ai-doc-generator
```

## 📈 Roadmap

- [ ] 10+ document types
- [ ] Human-in-the-loop approval workflow
- [ ] Multi-agent coordination
- [ ] Persistent state (resume workflows)
- [ ] Real ERPNext integration
- [ ] Production RAG with Pinecone
- [ ] E-signature integration
- [ ] Multi-language support (Thai/English)

## 🤝 Contributing

This is a prototype for demonstration. For production use:

1. Add real ERPNext API integration
2. Set up Vector DB for RAG
3. Implement proper authentication
4. Add comprehensive error handling
5. Write unit/integration tests

## 📄 License

MIT License - Feel free to use and modify

---

**Built with LangGraph** 🕸️ | **Powered by AI** 🤖 | **Made in Thailand** 🇹🇭
