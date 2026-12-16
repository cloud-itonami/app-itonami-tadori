export const REPO_FULL_NAME = "cloud-itonami/app-itonami-tadori" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-tadori-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.tadorithreattrace" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiTadori" as const;
export const ONTOLOGY_DISPLAY_NAME = "Tadori Threat Trace Ontology" as const;
export const ONTOLOGY_SUMMARY = "Domain ontology for the Tadori observatory system that ingests, attributes, and traces threat actors across social vectors and investigation cases using Kotoba S-form governance." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "tadoriThreatTraceToRepositoryAnchor",
    "fromObject": "ThreatActor",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "tadoriThreatTraceToCanonicalParent",
    "fromObject": "ThreatActor",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/tadori-threat-trace-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ThreatActor": "entityId",
  "InvestigationCase": "entityId",
  "AttributionFinding": "entityId",
  "SocialVector": "entityId",
  "TraceReport": "entityId",
  "SilenTadoriReview": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "ingest-threat-actor": {
    "objectType": "ThreatActor",
    "primaryKey": "entityId"
  },
  "open-investigation-case": {
    "objectType": "InvestigationCase",
    "primaryKey": "entityId"
  },
  "record-attribution-finding": {
    "objectType": "AttributionFinding",
    "primaryKey": "entityId"
  },
  "generate-trace-report": {
    "objectType": "TraceReport",
    "primaryKey": "entityId"
  },
  "submit-silen-review": {
    "objectType": "SilenTadoriReview",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
