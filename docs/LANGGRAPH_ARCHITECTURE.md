# LangGraph Workflow Architecture

## 📊 Workflow Visualization

```mermaid
graph TD
    START([User Request]) --> A[analyzeRequest]
    A -->|Extract Info| B[fetchLegalContext]
    B -->|Get Laws| C[fetchERPData]
    C -->|Get Company Data| D[validateData]

    D -->|Has Data?| E{Check}
    E -->|Missing Data| ERROR1([Return Error])
    E -->|Data Complete| F[generateStructuredDocument]

    F -->|Success?| G{Check Result}
    G -->|Failed & Retry < 2| F
    G -->|Failed & Max Retry| ERROR2([Return Error])
    G -->|Success| H[saveDocument]

    H --> END([Return Document ID])

    style START fill:#4CAF50
    style END fill:#2196F3
    style ERROR1 fill:#F44336
    style ERROR2 fill:#F44336
    style F fill:#FF9800
```

## 🏗️ State Schema

```typescript
{
  // Input
  documentType: string,           // e.g., "company-reg"
  userInput: { ... },              // Form data from user

  // Retrieved Data
  legalContexts: LegalContext[],   // From RAG
  companyData: CompanyData,        // From ERPNext

  // Output
  structuredData: { ... },         // Generated document
  documentId: string,              // Saved document ID

  // Control Flow
  needsMoreInfo: boolean,          // Validation flag
  missingFields: string[],         // What's missing
  errorMessage: string | null,     // Error tracking
  retryCount: number,              // Retry attempts
}
```

## 🔄 Node Descriptions

### 1. **analyzeRequest**

- **Purpose**: Parse and understand user input
- **Future**: Use LLM to extract intent from free text
- **Current**: Simple pass-through

### 2. **fetchLegalContext**

- **Purpose**: Retrieve relevant laws/regulations via RAG
- **Input**: `documentType`, `userInput.context`
- **Output**: `legalContexts[]`

### 3. **fetchERPData**

- **Purpose**: Get company information from ERPNext
- **Input**: `userInput.companyName`
- **Output**: `companyData`

### 4. **validateData**

- **Purpose**: Check if we have all required information
- **Logic**:
  - Missing companyData? → Flag error
  - No legal context? → Flag error
- **Output**: `needsMoreInfo`, `missingFields[]`

### 5. **generateStructuredDocument**

- **Purpose**: Use LLM to create structured JSON
- **Prompt Engineering**:
  ```
  Legal Knowledge: [legalContexts]
  Company Data: [companyData]
  User Request: [userInput]
  → Generate compliant document
  ```
- **Schema Validation**: Zod ensures output matches expected format
- **Retry Logic**: Max 2 retries on failure

### 6. **saveDocument**

- **Purpose**: Persist document to database
- **Output**: `documentId`

## 🎯 Conditional Edges

### `hasRequiredData(state)`

```typescript
if (state.needsMoreInfo) return "error";
return "generate";
```

### `shouldRetry(state)`

```typescript
if (state.errorMessage && state.retryCount < 2) return "retry";
if (state.structuredData) return "save";
return "error";
```

## 🚀 Usage Example

```typescript
import { generateDocumentWithGraph } from "@/lib/ai/graph";

const result = await generateDocumentWithGraph("company-reg", {
  companyName: "Acme Soap Factory",
  context: "Need to register a soap manufacturing company",
});

console.log(result.documentId); // "abc123"
console.log(result.data); // { title: "...", companyName: "...", ... }
```

## 🔍 Debugging

### Enable Graph Visualization

```typescript
import { createDocumentGenerationGraph } from "@/lib/ai/graph";

const graph = createDocumentGenerationGraph();
const graphImage = await graph.getGraph().drawMermaid();
console.log(graphImage); // Mermaid diagram
```

### Trace Execution

```bash
# In console, you'll see:
🚀 Starting LangGraph workflow for: company-reg
[Node: analyzeRequest] Processing: company-reg
[Node: fetchLegalContext] company-reg
[RAG] Retrieving context for: company-reg
[Node: fetchERPData] Acme Soap Factory
[ERP] Fetching data for: Acme Soap Factory
[Node: validateData]
[Node: generateStructuredDocument]
[Mock Mode] Generating mock structured data...
[Node: saveDocument]
✅ Graph execution completed
```

## 📈 Scalability Benefits

### Adding New Document Types

```typescript
// Just add new schema
export const FactoryLicenseSchema = z.object({
  // ...
});

// Graph handles everything automatically!
// Same nodes, same edges, different data
```

### Adding New Nodes

```typescript
// Example: Add human-in-the-loop approval
export async function waitForApproval(state) {
  // Send to review queue
  // Wait for human decision
  return { approved: true };
}

workflow.addNode("review", waitForApproval);
workflow.addConditionalEdges("generate", (s) => s.needsReview, {
  yes: "review",
  no: "save",
});
```

### Multi-Agent Architecture

```typescript
// Future: Specialized agents
const legalAgent = createLegalReviewAgent();
const financialAgent = createFinancialAgent();
const complianceAgent = createComplianceAgent();

workflow
  .addNode("legalReview", legalAgent)
  .addNode("financialCalc", financialAgent)
  .addNode("complianceCheck", complianceAgent);
```

## 🛡️ Error Handling

### Automatic Retries

- Node failures → Retry up to 2 times
- Records `retryCount` in state
- Prevents infinite loops

### Graceful Degradation

```typescript
// If LLM fails, use template-based generation
if (error && retryCount >= 2) {
  return generateTemplateBasedDocument(state);
}
```

## 🔮 Future Enhancements

1. **Persistent State**: Save workflow state to DB

   ```typescript
   const checkpointer = new SqliteSaver(db);
   const graph = workflow.compile({ checkpointer });
   ```

2. **Streaming Updates**: Real-time progress to UI

   ```typescript
   for await (const event of graph.stream(input)) {
     console.log(event); // Send to frontend via SSE
   }
   ```

3. **Human-in-the-Loop**: Approval gates

   ```typescript
   workflow.addNode("humanReview", async (state) => {
     await waitForUserApproval(state.documentId);
     return state;
   });
   ```

4. **Multi-Document Workflows**: Chain documents
   ```typescript
   // Company Reg → Tax ID → Bank Account → Factory License
   const chainGraph = new StateGraph(...)
     .addNode('companyReg', companyRegGraph)
     .addNode('taxId', taxIdGraph)
     .addEdge('companyReg', 'taxId');
   ```

---

## 📚 References

- [LangGraph Documentation](https://langchain-ai.github.io/langgraph/)
- [State Management](https://langchain-ai.github.io/langgraph/concepts/#state)
- [Conditional Edges](https://langchain-ai.github.io/langgraph/how-tos/branching/)
