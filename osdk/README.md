<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-graph-sos-intel — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-graph-sos-intel-v1`
- **Display Name**: Graph SOS Intelligence
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `graphSosIntelToRepositoryAnchor` -> `gov.RepositoryAnchor`, `graphSosIntelToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 0 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `SosSignal` (PK: `entityId`) — An incoming SOS distress signal ingested from sensor or user sources for triage and correlation.
- `GraphNode` (PK: `entityId`) — A vertex in the intelligence graph representing an entity, location, or actor relevant to SOS operations.
- `GraphEdge` (PK: `entityId`) — An edge connecting two graph nodes, encoding a relationship or correlation pathway.
- `IntelCorrelation` (PK: `entityId`) — A computed correlation linking multiple SOS signals and graph nodes into a unified intelligence picture.
- `SosReview` (PK: `entityId`) — A human-in-the-loop review record for triaging and validating SOS signals before dispatch.
- `SosDispatch` (PK: `entityId`) — A dispatch order generated from validated SOS intelligence, routing response resources to affected parties.
