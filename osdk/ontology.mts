import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-graph-sos-intel under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSosSignal = defineObject({
  apiName: "SosSignal",
  displayName: "SOS Signal",
  pluralDisplayName: "SOS Signals",
  description: "A single incoming signal or alert captured from the graph intelligence pipeline.",
  primaryKeyPropertyApiName: "signalId",
  titlePropertyApiName: "signalId",
  implementsInterfaces: interfaceMapping,
  properties: {
    signalId: str(),
    signalType: str(),
    severity: int(),
    capturedAt: ts(),
    isResolved: bool(),
    nodeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGraphNode = defineObject({
  apiName: "GraphNode",
  displayName: "Graph Node",
  pluralDisplayName: "Graph Nodes",
  description: "An entity or actor represented as a node within the intelligence graph.",
  primaryKeyPropertyApiName: "nodeId",
  titlePropertyApiName: "nodeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    nodeId: str(),
    nodeLabel: str(),
    nodeType: str(),
    trustScore: dbl(),
    lastSeenAt: ts(),
    correlationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIntelCorrelation = defineObject({
  apiName: "IntelCorrelation",
  displayName: "Intel Correlation",
  pluralDisplayName: "Intel Correlations",
  description: "A recorded correlation between two or more graph nodes or signals indicating shared threat patterns.",
  primaryKeyPropertyApiName: "correlationId",
  titlePropertyApiName: "correlationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    correlationId: str(),
    confidence: dbl(),
    method: str(),
    establishedAt: ts(),
    isActive: bool(),
    signalId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSosDispatch = defineObject({
  apiName: "SosDispatch",
  displayName: "SOS Dispatch",
  pluralDisplayName: "SOS Dispatchs",
  description: "A dispatch record for routing a signal or correlation to an analyst or automated response system.",
  primaryKeyPropertyApiName: "dispatchId",
  titlePropertyApiName: "dispatchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    dispatchId: str(),
    targetQueue: str(),
    priority: int(),
    dispatchedAt: ts(),
    isAcknowledged: bool(),
    signalId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGraphEdge = defineObject({
  apiName: "GraphEdge",
  displayName: "Graph Edge",
  pluralDisplayName: "Graph Edges",
  description: "A directed edge connecting two graph nodes, representing a relationship or interaction.",
  primaryKeyPropertyApiName: "edgeId",
  titlePropertyApiName: "edgeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    edgeId: str(),
    edgeType: str(),
    weight: dbl(),
    firstObservedAt: ts(),
    isAnomalous: bool(),
    nodeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSosReview = defineObject({
  apiName: "SosReview",
  displayName: "SOS Review",
  pluralDisplayName: "SOS Reviews",
  description: "An analyst review record documenting triage decisions and outcomes for a signal or correlation.",
  primaryKeyPropertyApiName: "reviewId",
  titlePropertyApiName: "reviewId",
  implementsInterfaces: interfaceMapping,
  properties: {
    reviewId: str(),
    reviewerId: str(),
    outcome: str(),
    reviewedAt: ts(),
    isEscalated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkNodeHasSignal = defineLink({
  apiName: "nodeHasSignal",
  one: {
    object: objGraphNode,
    metadata: {
      apiName: "signals",
      displayName: "signals",
      pluralDisplayName: "signals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSosSignal,
    metadata: {
      apiName: "sourceNode",
      displayName: "sourceNode",
      pluralDisplayName: "sourceNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "nodeId",
});

export const linkSignalCorrelatesWith = defineLink({
  apiName: "signalCorrelatesWith",
  one: {
    object: objSosSignal,
    metadata: {
      apiName: "correlations",
      displayName: "correlations",
      pluralDisplayName: "correlations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIntelCorrelation,
    metadata: {
      apiName: "sourceSignal",
      displayName: "sourceSignal",
      pluralDisplayName: "sourceSignal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "signalId",
});

export const linkCorrelationLinksNodes = defineLink({
  apiName: "correlationLinksNodes",
  one: {
    object: objIntelCorrelation,
    metadata: {
      apiName: "linkedNodes",
      displayName: "linkedNodes",
      pluralDisplayName: "linkedNodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGraphNode,
    metadata: {
      apiName: "correlation",
      displayName: "correlation",
      pluralDisplayName: "correlation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "correlationId",
});

export const linkSignalDispatchedTo = defineLink({
  apiName: "signalDispatchedTo",
  one: {
    object: objSosSignal,
    metadata: {
      apiName: "dispatches",
      displayName: "dispatches",
      pluralDisplayName: "dispatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSosDispatch,
    metadata: {
      apiName: "sourceSignal",
      displayName: "sourceSignal",
      pluralDisplayName: "sourceSignal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "signalId",
});

export const linkNodeConnectedViaEdge = defineLink({
  apiName: "nodeConnectedViaEdge",
  one: {
    object: objGraphNode,
    metadata: {
      apiName: "outgoingEdges",
      displayName: "outgoingEdges",
      pluralDisplayName: "outgoingEdges",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGraphEdge,
    metadata: {
      apiName: "sourceNode",
      displayName: "sourceNode",
      pluralDisplayName: "sourceNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "nodeId",
});

export const actionFlagSosSignal = defineCreateObjectAction({
  objectType: objSosSignal,
  apiName: "flag-sos-signal",
  displayName: "Flag SOS Signal",
  description: "Flags a signal for immediate triage by setting isResolved to false and incrementing severity.",
  status: "active",
  parameterConfiguration: {
    signalId: reqStr(),
    signalType: reqStr(),
    severity: reqInt(),
    capturedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEstablishNodeCorrelation = defineCreateObjectAction({
  objectType: objIntelCorrelation,
  apiName: "establish-node-correlation",
  displayName: "Establish Node Correlation",
  description: "Creates a new correlation record linking two graph nodes based on shared signal patterns.",
  status: "active",
  parameterConfiguration: {
    correlationId: reqStr(),
    confidence: reqDbl(),
    method: reqStr(),
    establishedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchSosAlert = defineCreateObjectAction({
  objectType: objSosDispatch,
  apiName: "dispatch-sos-alert",
  displayName: "Dispatch SOS Alert",
  description: "Routes a flagged signal to an analyst queue with the specified priority level.",
  status: "active",
  parameterConfiguration: {
    dispatchId: reqStr(),
    targetQueue: reqStr(),
    priority: reqInt(),
    dispatchedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteSosReview = defineCreateObjectAction({
  objectType: objSosReview,
  apiName: "complete-sos-review",
  displayName: "Complete SOS Review",
  description: "Records the final outcome of an analyst review and marks it as completed.",
  status: "active",
  parameterConfiguration: {
    reviewId: reqStr(),
    reviewerId: reqStr(),
    outcome: reqStr(),
    reviewedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateNodeTrustScore = defineCreateObjectAction({
  objectType: objGraphNode,
  apiName: "update-node-trust-score",
  displayName: "Update Node Trust Score",
  description: "Recalculates and updates the trust score for a graph node based on recent edge activity.",
  status: "active",
  parameterConfiguration: {
    nodeId: reqStr(),
    nodeLabel: reqStr(),
    nodeType: reqStr(),
    trustScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
