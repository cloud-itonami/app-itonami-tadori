<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-tadori — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-tadori-v1`
- **Display Name**: Tadori Threat Trace Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `tadoriThreatTraceToRepositoryAnchor` -> `gov.RepositoryAnchor`, `tadoriThreatTraceToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ThreatActor` (PK: `entityId`) — A tracked adversary entity ingested from threat intelligence feeds, OFAC listings, or Malak trace reports.
- `InvestigationCase` (PK: `entityId`) — An open or closed case mandating attribution and trace analysis against one or more threat actors.
- `AttributionFinding` (PK: `entityId`) — A discrete attribution result linking a threat actor to a specific social vector or infrastructure node.
- `SocialVector` (PK: `entityId`) — A social media post or channel tracked through the state machine for adversary communication monitoring.
- `TraceReport` (PK: `entityId`) — A Malak trace report artifact documenting the full attribution chain from intake to finding.
- `SilenTadoriReview` (PK: `entityId`) — A governance review artifact recording Silen-mode oversight decisions on trace and attribution outputs.
