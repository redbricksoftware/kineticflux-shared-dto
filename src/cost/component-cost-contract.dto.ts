export type SizeHintDTO =
  | { kind: 'fixed'; chars: number }
  | { kind: 'echoInput' }
  | { kind: 'unknown' };

export type ComponentCostContractDTO =
  | {
      kind: 'agent';
      modelFrom: { handleInput: string };           // e.g. 'llm'
      promptInputs: readonly string[];              // e.g. ['input', 'systemPrompt']
      iterationsFrom: string;                       // e.g. 'maxIterations'
      expectedIterations: number;                   // typical-case middle (e.g. 3)
      toolGrowthFactor: number;                     // 0..1; per-iteration tool-result accumulation
      cacheableInputs?: readonly string[];          // inputs eligible for prompt-cache (e.g. ['systemPrompt'])
      providerCacheable?: 'anthropic-explicit' | 'none';  // cache mechanism supported by the provider
    }
  | {
      kind: 'llmHandle';                            // emits a handle, no direct cost
      modelFrom: string;                            // e.g. 'model'
    }
  | {
      kind: 'tool';                                 // called by an Agent; cost rolls into Agent
      outputSize: SizeHintDTO;
    }
  | {
      kind: 'passthrough';                          // Filter, Mapper, Loop body
      outputSize: SizeHintDTO;                      // typically { kind: 'echoInput' }
    }
  | {
      kind: 'apiCall';                              // future: paid HTTP connectors
      // Integer micro-USD (USD × 1_000_000) as a BIGINT-safe string — same unit
      // as FlowRun.totalCostMicros. String, not number, so money never rides a
      // JSON float. '0' today; extensible when paid HTTP connectors land.
      pricePerCallMicros: string;
      outputSize: SizeHintDTO;
    }
  | {
      kind: 'llmCall';                               // single-shot LLM call (LlmExtract) OR model-handle router (LlmRouter)
      modelFrom: { handleInput: string };            // e.g. 'llm' — the upstream LlmComponent handle to price against
      // The fields below are supplied by single-shot callers (LlmExtract) so the
      // estimator can size the prompt + schema-constrained output. A router that
      // merely selects a downstream model handle omits them — its own direct cost
      // is the classification call, estimated as the upstream model with no extra
      // prompt budget (promptInputs ?? [], retryFactor ?? 1).
      promptInputs?: readonly string[];              // e.g. ['data', 'instructions', 'systemPrompt']
      schemaInput?: string;                          // e.g. 'schema' — estimator walks for output sizing
      retryFactor?: number;                          // 1 (no retry) or 2 (single retry like LlmExtract)
    }
  | {
      kind: 'dbCall';                                // DatabaseQuery — non-LLM; $0 model cost, real row-data output
      outputSize: SizeHintDTO;                       // typically { kind: 'unknown' } — row count varies by query
    }
  | {
      kind: 'embeddingCall';                         // Embedding — embeds text via a model named by a string input
      modelFrom: string;                             // input name carrying the embedding model id, e.g. 'model'
      outputSize: SizeHintDTO;                       // typically { kind: 'unknown' } — vector payload size varies
    }
  | {
      kind: 'ragCall';                               // RAG retrieve(+generate) — embedding model + retrieved-doc output
      modelFrom: string;                             // input name carrying the embedding model id, e.g. 'embeddingModel'
      outputSize: SizeHintDTO;                       // typically { kind: 'unknown' } — retrieved-doc bytes vary
    }
  | {
      kind: 'loop';
      itemsInput: string;                            // input name holding the items array
      itemsPath: string;                             // dot-path to items within that input
      bodyVertexEndIdInput: string;                  // input name carrying the loop body's terminal vertex id
      defaultIterations: number;                     // fallback when no sample/override available
    };
