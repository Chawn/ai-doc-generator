# Implementation Plan: Auto-Consultant Document Generator

## 📋 Overview

ระบบ **Auto-Consultant Document Generator** เป็นแพลตฟอร์มที่ใช้ AI ในการสร้างเอกสารทางกฎหมายและธุรกิจอัตโนมัติ โดยดึงข้อมูลจาก ERPNext และวิเคราะห์กฎหมายที่เกี่ยวข้องผ่าน RAG (Retrieval-Augmented Generation)

### Core Features

- 🎨 **Premium UI**: Modern glassmorphism design with dark mode
- 🤖 **AI Agent**: Stateful workflow orchestration
- 📄 **PDF Generation**: Real-time document rendering
- 🔗 **ERP Integration**: Fetch company data from ERPNext
- ⚖️ **Legal RAG**: Context-aware legal compliance

---

## 🏗️ Architecture

```mermaid
graph LR
    A[User Interface] --> B[Next.js API Routes]
    B --> C[AI Agent Orchestrator]
    C --> D[Legal RAG]
    C --> E[ERPNext Client]
    C --> F[LLM Provider]
    F --> G[Structured Output]
    G --> H[PDF Engine]
    H --> A
```

### Data Flow

1. User selects document type and provides context
2. Agent retrieves legal knowledge (RAG)
3. Agent fetches company data (ERP)
4. LLM generates structured JSON (Zod validation)
5. PDF template renders the document
6. User previews and downloads

---

## 🛠️ Tech Stack

### Frontend

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Vanilla CSS + CSS Modules
- **Icons**: Lucide React
- **State**: React Hooks

### Backend

- **Runtime**: Node.js (Next.js API Routes)
- **AI Orchestration**: LangGraph (Stateful workflows)
- **AI SDK**: Vercel AI SDK Core
- **LLM**: OpenAI GPT-4o (or Claude 3.5 Sonnet)
- **Schema Validation**: Zod
- **PDF**: @react-pdf/renderer

### Data & Storage

- **Database**: In-memory (Demo) → Supabase/PostgreSQL (Production)
- **Vector DB**: Pinecone or Supabase pgvector (for RAG)
- **ERP**: Mock Client → ERPNext API

---

## 📂 Project Structure

```
ai-doc-generator/
├── app/
│   ├── page.tsx                    # Dashboard
│   ├── documents/
│   │   ├── new/page.tsx            # Document Wizard
│   │   └── [id]/page.tsx           # PDF Preview
│   ├── api/
│   │   └── generate-document/
│   │       └── route.ts            # Generation API
│   └── globals.css                 # Design tokens
├── components/
│   ├── ui/
│   │   ├── Sidebar.tsx             # Navigation
│   │   └── Header.tsx              # Page header
│   └── document/
│       └── PDFPreview.tsx          # PDF viewer
├── lib/
│   ├── ai/
│   │   ├── agent.ts                # Main orchestrator
│   │   └── schema.ts               # Zod schemas
│   ├── erp/
│   │   └── client.ts               # ERP data fetcher
│   ├── legal/
│   │   └── rag.ts                  # Legal context retrieval
│   ├── pdf/
│   │   └── templates/
│   │       └── CompanyRegistrationTemplate.tsx
│   ├── db.ts                       # In-memory storage
│   └── utils.ts                    # Utilities
└── package.json
```

---

## 🔄 AI Agent Workflow

### Agent Pipeline (LangGraph-based)

```typescript
// lib/ai/graph.ts

const workflow = new StateGraph(DocumentGenerationState)
  .addNode("analyze", analyzeRequest)
  .addNode("fetchLegal", fetchLegalContext)
  .addNode("fetchERP", fetchERPData)
  .addNode("validate", validateData)
  .addNode("generate", generateStructuredDocument)
  .addNode("save", saveDocument)

  .addEdge("__start__", "analyze")
  .addEdge("analyze", "fetchLegal")
  .addEdge("fetchLegal", "fetchERP")
  .addEdge("fetchERP", "validate")

  .addConditionalEdges("validate", hasRequiredData, {
    generate: "generate",
    error: END,
  })

  .addConditionalEdges("generate", shouldRetry, {
    retry: "generate",
    save: "save",
    error: END,
  })

  .addEdge("save", END);

const graph = workflow.compile();
const result = await graph.invoke(initialState);
```

### Workflow States (LangGraph)

1. **analyzeRequest**: Parse user input
2. **fetchLegalContext**: Retrieve laws via RAG
3. **fetchERPData**: Get company data from ERP
4. **validateData**: Check completeness
5. **generateStructuredDocument**: LLM generates JSON (with retry)
6. **saveDocument**: Persist to database

---

## 📝 Document Schemas

### Company Registration

```typescript
export const CompanyRegistrationSchema = z.object({
  title: z.string(),
  companyName: z.string(),
  registrationNumber: z.string().optional(),
  date: z.string(),
  objectives: z.array(z.string()),
  capital: z.number(),
  directors: z.array(z.string()),
  shareholders: z.array(
    z.object({
      name: z.string(),
      shares: z.number(),
    }),
  ),
  officeAddress: z.string(),
  legalNotes: z.string(),
});
```

---

## 🎨 Design System

### CSS Variables (globals.css)

```css
:root {
  /* Brand Colors */
  --primary-h: 250;
  --primary-s: 100%;
  --primary-l: 65%;
  --primary: hsl(var(--primary-h), var(--primary-s), var(--primary-l));

  /* Glassmorphism */
  --bg-glass: hsla(230, 15%, 12%, 0.6);
  --glass-blur: 12px;
  --glass-border: 1px solid hsla(0, 0%, 100%, 0.1);
}
```

### Design Principles

- **Glassmorphism**: backdrop-filter + transparency
- **Dark Mode First**: Dark backgrounds with vibrant gradients
- **Micro-animations**: Hover effects, loading states
- **Typography**: Outfit font (Google Fonts)

---

## 🚀 Installation & Setup

### Prerequisites

- Node.js 18+
- npm or bun

### Installation

```bash
# Clone or navigate to project
cd ai-doc-generator

# Install dependencies
npm install

# Set up environment variables
echo "OPENAI_API_KEY=your_key_here" > .env.local

# Run development server
npm run dev
```

### Environment Variables

```env
# .env.local
OPENAI_API_KEY=sk-...
ERPNEXT_URL=https://your-erpnext.com
ERPNEXT_API_KEY=...
```

---

## 🔗 ERPNext Integration

### Current State (Mock)

```typescript
// lib/erp/client.ts
export async function getCompanyData(name: string) {
  // Mock database lookup
  return {
    name: "Acme Soap Factory Co., Ltd.",
    capital: 1000000,
    directors: ["John Doe"],
    // ...
  };
}
```

### Production Implementation

```typescript
import axios from "axios";

export async function getCompanyData(name: string) {
  const response = await axios.get(
    `${process.env.ERPNEXT_URL}/api/resource/Company/${name}`,
    {
      headers: {
        Authorization: `token ${process.env.ERPNEXT_API_KEY}`,
      },
    },
  );

  return response.data.data;
}
```

---

## 🧠 RAG Implementation

### Current State (Mock)

```typescript
// lib/legal/rag.ts
export async function getLegalContext(docType: string, query: string) {
  return MOCK_KNOWLEDGE_BASE[docType] || [];
}
```

### Production with Vector DB

```typescript
import { SupabaseVectorStore } from "langchain/vectorstores/supabase";
import { OpenAIEmbeddings } from "langchain/embeddings/openai";

export async function getLegalContext(docType: string, query: string) {
  const vectorStore = new SupabaseVectorStore(new OpenAIEmbeddings(), {
    client: supabase,
    tableName: "legal_documents",
  });

  const results = await vectorStore.similaritySearch(query, 3);
  return results.map((r) => ({
    source: r.metadata.source,
    content: r.pageContent,
  }));
}
```

---

## 📄 PDF Template System

### React-PDF Template

```tsx
// lib/pdf/templates/CompanyRegistrationTemplate.tsx
export const CompanyRegistrationTemplate = ({ data }: Props) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <View style={styles.header}>
        <Text style={styles.title}>{data.title}</Text>
      </View>
      {/* Dynamic content based on data */}
    </Page>
  </Document>
);
```

### Adding New Templates

1. Create new schema in `lib/ai/schema.ts`
2. Create PDF template in `lib/pdf/templates/`
3. Update agent logic to support new type
4. Add UI card in Dashboard

---

## 🔒 Security Considerations

### Data Privacy

- ⚠️ **Never log sensitive data** from ERPNext
- Use **data minimization**: Only fetch required fields
- Implement **access control** for document viewing

### API Security

- Use **environment variables** for API keys
- Implement **rate limiting** on API routes
- Add **authentication** (NextAuth.js)

---

## 🧪 Testing Strategy

### Unit Tests

```bash
# Test individual components
npm run test
```

### Integration Tests

- Test API routes with mock data
- Verify PDF generation
- Test ERP data fetching

### Manual Testing Checklist

- [ ] Dashboard loads correctly
- [ ] Document wizard accepts input
- [ ] AI generates valid JSON
- [ ] PDF previews properly
- [ ] Download works

---

## 📈 Future Enhancements

### Phase 2: Advanced Features

- [ ] **Multi-document support**: Factory License, Tax Forms
- [ ] **Real-time collaboration**: Multiple users editing
- [ ] **Version control**: Track document changes
- [ ] **E-signature integration**: DocuSign / Adobe Sign
- [ ] **Template customization**: WYSIWYG editor

### Phase 3: Enterprise

- [ ] **Multi-tenant**: Support multiple companies
- [ ] **Advanced RAG**: Semantic search with reranking
- [ ] **LangGraph**: Complex multi-step workflows
- [ ] **Analytics**: Document generation metrics
- [ ] **API for external apps**: REST/GraphQL

---

## 🐛 Troubleshooting

### Common Issues

#### "Cannot find module '@react-pdf/renderer'"

```bash
npm install @react-pdf/renderer
```

#### PDF not rendering

- Check browser console for errors
- Ensure data structure matches schema
- Verify dynamic import is working

#### API returns 500 error

- Check `.env.local` has `OPENAI_API_KEY`
- Verify mock data structure
- Check server logs: `npm run dev`

---

## 📚 References

- [Next.js Documentation](https://nextjs.org/docs)
- [Vercel AI SDK](https://sdk.vercel.ai/docs)
- [React-PDF](https://react-pdf.org/)
- [Zod](https://zod.dev/)
- [LangGraph](https://langchain-ai.github.io/langgraph/)

---

## 👥 Contributors

**Project Lead**: AI Development Team  
**Designer**: Premium UI/UX Design  
**Backend**: AI Agent & Integration

---

## 📄 License

MIT License - Feel free to use and modify
