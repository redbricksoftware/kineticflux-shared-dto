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
      kind: 'llmCall';                               // single-shot LLM call with schema-constrained output
      modelFrom: { handleInput: string };            // e.g. 'llm'
      promptInputs: readonly string[];               // e.g. ['data', 'instructions', 'systemPrompt']
      schemaInput: string;                           // e.g. 'schema' — estimator walks for output sizing
      retryFactor: number;                           // 1 (no retry) or 2 (single retry like LlmExtract)
    }
  | {
      kind: 'loop';
      itemsInput: string;                            // input name holding the items array
      itemsPath: string;                             // dot-path to items within that input
      bodyVertexEndIdInput: string;                  // input name carrying the loop body's terminal vertex id
      defaultIterations: number;                     // fallback when no sample/override available
    };
