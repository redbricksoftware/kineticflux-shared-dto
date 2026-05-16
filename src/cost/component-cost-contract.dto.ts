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
      pricePerCallUsd: number;                      // 0 today; extensible
      outputSize: SizeHintDTO;
    }
  | {
      kind: 'llmCall';                               // single-shot LLM call with schema-constrained output
      modelFrom: { handleInput: string };            // e.g. 'llm'
      promptInputs: readonly string[];               // e.g. ['data', 'instructions', 'systemPrompt']
      schemaInput: string;                           // e.g. 'schema' — estimator walks for output sizing
      retryFactor: number;                           // 1 (no retry) or 2 (single retry like LlmExtract)
    };
