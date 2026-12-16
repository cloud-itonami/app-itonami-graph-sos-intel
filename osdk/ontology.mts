import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSosSignal = defineObject({
  apiName: "SosSignal",
  displayName: "SOS Signal",
  pluralDisplayName: "SOS Signals",
  description: "An incoming SOS distress signal ingested from sensor or user sources for triage and correlation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    signalSource: str(),
    severityLevel: int(),
    ingestionTimestamp: ts(),
    isVerified: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGraphNode = defineObject({
  apiName: "GraphNode",
  displayName: "Graph Node",
  pluralDisplayName: "Graph Nodes",
  description: "A vertex in the intelligence graph representing an entity, location, or actor relevant to SOS operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nodeLabel: str(),
    nodeType: str(),
    trustScore: dbl(),
    lastUpdated: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGraphEdge = defineObject({
  apiName: "GraphEdge",
  displayName: "Graph Edge",
  pluralDisplayName: "Graph Edges",
  description: "An edge connecting two graph nodes, encoding a relationship or correlation pathway.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    edgeWeight: dbl(),
    edgeType: str(),
    isCorroborated: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIntelCorrelation = defineObject({
  apiName: "IntelCorrelation",
  displayName: "Intel Correlation",
  pluralDisplayName: "Intel Correlations",
  description: "A computed correlation linking multiple SOS signals and graph nodes into a unified intelligence picture.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    confidenceScore: dbl(),
    correlationMethod: str(),
    computedAt: ts(),
    isActionable: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSosReview = defineObject({
  apiName: "SosReview",
  displayName: "SOS Review",
  pluralDisplayName: "SOS Reviews",
  description: "A human-in-the-loop review record for triaging and validating SOS signals before dispatch.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reviewerId: str(),
    reviewStatus: str(),
    reviewNotes: str(),
    reviewedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSosDispatch = defineObject({
  apiName: "SosDispatch",
  displayName: "SOS Dispatch",
  pluralDisplayName: "SOS Dispatchs",
  description: "A dispatch order generated from validated SOS intelligence, routing response resources to affected parties.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    dispatchTarget: str(),
    priorityLevel: int(),
    dispatchedAt: ts(),
    isAcknowledged: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSignalOriginatesFromNode = defineLink({
  apiName: "signalOriginatesFromNode",
  one: {
    object: objSosSignal,
    metadata: {
      apiName: "originatingNodes",
      displayName: "originatingNodes",
      pluralDisplayName: "originatingNodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGraphNode,
    metadata: {
      apiName: "originatingSignals",
      displayName: "originatingSignals",
      pluralDisplayName: "originatingSignals",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCorrelationBundlesSignals = defineLink({
  apiName: "correlationBundlesSignals",
  one: {
    object: objIntelCorrelation,
    metadata: {
      apiName: "bundledSignals",
      displayName: "bundledSignals",
      pluralDisplayName: "bundledSignals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSosSignal,
    metadata: {
      apiName: "containingCorrelation",
      displayName: "containingCorrelation",
      pluralDisplayName: "containingCorrelation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReviewCoversSignal = defineLink({
  apiName: "reviewCoversSignal",
  one: {
    object: objSosReview,
    metadata: {
      apiName: "reviewedSignals",
      displayName: "reviewedSignals",
      pluralDisplayName: "reviewedSignals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSosSignal,
    metadata: {
      apiName: "reviewingRecord",
      displayName: "reviewingRecord",
      pluralDisplayName: "reviewingRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDispatchDerivedFromCorrelation = defineLink({
  apiName: "dispatchDerivedFromCorrelation",
  one: {
    object: objSosDispatch,
    metadata: {
      apiName: "sourceCorrelations",
      displayName: "sourceCorrelations",
      pluralDisplayName: "sourceCorrelations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIntelCorrelation,
    metadata: {
      apiName: "derivedDispatches",
      displayName: "derivedDispatches",
      pluralDisplayName: "derivedDispatches",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "graphSosIntelToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "graphSosIntelGovernedRecords",
      displayName: "graphSosIntelGovernedRecords",
      pluralDisplayName: "graphSosIntelGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSosSignal,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "graphSosIntelToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "graphSosIntelDomainItems",
      displayName: "graphSosIntelDomainItems",
      pluralDisplayName: "graphSosIntelDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSosSignal,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionFlagSosSignal = defineCreateObjectAction({
  objectType: objSosSignal,
  apiName: "flag-sos-signal",
  displayName: "Flag SOS Signal",
  description: "Marks an incoming SOS signal as requiring immediate triage and sets the verification flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    signalSource: reqStr(),
    severityLevel: reqInt(),
    ingestionTimestamp: reqTs(),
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
  description: "Creates a new correlation record linking multiple SOS signals and graph nodes based on shared evidence.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    confidenceScore: reqDbl(),
    correlationMethod: reqStr(),
    computedAt: reqTs(),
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
  description: "Recalculates and updates the trust score for a graph node based on new edge evidence.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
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

export const actionCompleteSosReview = defineCreateObjectAction({
  objectType: objSosReview,
  apiName: "complete-sos-review",
  displayName: "Complete SOS Review",
  description: "Finalizes a pending SOS review by setting the review status and recording reviewer notes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reviewerId: reqStr(),
    reviewStatus: reqStr(),
    reviewNotes: reqStr(),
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
  description: "Issues a new dispatch order from an actionable correlation to the appropriate response target.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    dispatchTarget: reqStr(),
    priorityLevel: reqInt(),
    dispatchedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
