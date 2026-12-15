export const REPO_FULL_NAME = "cloud-itonami/app-itonami-tadori" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-tadori-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.tadorithreatobservatory" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiTadori" as const;
export const ONTOLOGY_DISPLAY_NAME = "Tadori Threat Observatory" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Tadori KOTOBA mesh application that ingests, attributes, and traces threat intelligence across actors, cases, and social vectors." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/tadori-threat-observatory-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ThreatActor": "entityId",
  "InvestigationCase": "caseId",
  "AttributionFinding": "findingId",
  "TraceReport": "reportId",
  "SocialVector": "postId",
  "SilenTadoriReview": "reviewId"
} as const;
export const ACTION_BINDINGS = {
  "ingest-threat-actor": {
    "objectType": "ThreatActor",
    "primaryKey": "entityId"
  },
  "open-investigation-case": {
    "objectType": "InvestigationCase",
    "primaryKey": "caseId"
  },
  "record-attribution-finding": {
    "objectType": "AttributionFinding",
    "primaryKey": "findingId"
  },
  "generate-trace-report": {
    "objectType": "TraceReport",
    "primaryKey": "reportId"
  },
  "submit-silen-review": {
    "objectType": "SilenTadoriReview",
    "primaryKey": "reviewId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
