/**
 * Optional body for `POST /agent/runs/:flowRunId/start`. The on-prem agent
 * sends the runner build version + its stable boot instance name so svc can
 * persist them onto the FlowRun at claim time (parity with the cloud worker,
 * which writes them directly via markRunning). Both fields are optional so an
 * older agent that sends an empty body still claims successfully.
 */
export declare class AgentClaimStartDTO {
    runnerVersion?: string;
    runnerInstanceId?: string;
}
