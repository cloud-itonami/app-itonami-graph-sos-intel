export const REPO_FULL_NAME = "cloud-itonami/app-itonami-graph-sos-intel" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-graph-sos-intel-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.graphsosintel" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiGraphSosIntel" as const;
export const ONTOLOGY_DISPLAY_NAME = "Graph SOS Intelligence" as const;
export const ONTOLOGY_SUMMARY = "Ontology for graph-based SOS signal intelligence, correlation, and dispatch operations within the Itonami platform." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "graphSosIntelToRepositoryAnchor",
    "fromObject": "SosSignal",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "graphSosIntelToCanonicalParent",
    "fromObject": "SosSignal",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 0 as const;
export const SDK_PACKAGE_NAME = "@itonami/graph-sos-intel-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SosSignal": "entityId",
  "GraphNode": "entityId",
  "GraphEdge": "entityId",
  "IntelCorrelation": "entityId",
  "SosReview": "entityId",
  "SosDispatch": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "flag-sos-signal": {
    "objectType": "SosSignal",
    "primaryKey": "entityId"
  },
  "establish-node-correlation": {
    "objectType": "IntelCorrelation",
    "primaryKey": "entityId"
  },
  "update-node-trust-score": {
    "objectType": "GraphNode",
    "primaryKey": "entityId"
  },
  "complete-sos-review": {
    "objectType": "SosReview",
    "primaryKey": "entityId"
  },
  "dispatch-sos-alert": {
    "objectType": "SosDispatch",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
