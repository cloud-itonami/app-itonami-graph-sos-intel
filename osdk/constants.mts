export const REPO_FULL_NAME = "cloud-itonami/app-itonami-graph-sos-intel" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-graph-sos-intel-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.graphsosintel" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiGraphSosIntel" as const;
export const ONTOLOGY_DISPLAY_NAME = "Graph SOS Intel" as const;
export const ONTOLOGY_SUMMARY = "Ontology for graph-based social-network intelligence analysis, signal collection, and threat correlation across distributed node topologies." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/graph-sos-intel-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SosSignal": "signalId",
  "GraphNode": "nodeId",
  "IntelCorrelation": "correlationId",
  "SosDispatch": "dispatchId",
  "GraphEdge": "edgeId",
  "SosReview": "reviewId"
} as const;
export const ACTION_BINDINGS = {
  "flag-sos-signal": {
    "objectType": "SosSignal",
    "primaryKey": "signalId"
  },
  "establish-node-correlation": {
    "objectType": "IntelCorrelation",
    "primaryKey": "correlationId"
  },
  "dispatch-sos-alert": {
    "objectType": "SosDispatch",
    "primaryKey": "dispatchId"
  },
  "complete-sos-review": {
    "objectType": "SosReview",
    "primaryKey": "reviewId"
  },
  "update-node-trust-score": {
    "objectType": "GraphNode",
    "primaryKey": "nodeId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
