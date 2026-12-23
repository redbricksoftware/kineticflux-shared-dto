/**
 * An entry of `maskedOutputs`, beside `outputs` in `FlowRun.result`: the saved
 * output of this step is not what the next steps got, because a saved secret
 * was taken out. It is good to look at, not to go on with.
 */
export interface MaskedOutput {
    vertexId: string;
    /** Whether running the step once more changes nothing: it only reads, or says that it can be repeated. */
    mayRepeat: boolean;
}
/** In an entry of `FlowRun.seedOutputs`: this is a masked output that no step will need, so the new run must say so again. */
export declare const MASKED_SEED = "__masked";
