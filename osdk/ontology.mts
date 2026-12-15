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
  description: "Common governed interface for cloud-itonami/app-itonami-tadori under ADR-2608130100 and ADR-0093.",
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

export const objThreatActor = defineObject({
  apiName: "ThreatActor",
  displayName: "Threat Actor",
  pluralDisplayName: "Threat Actors",
  description: "An adversary entity tracked by the Tadori observatory, sourced from OFAC and Malak trace feeds.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    alias: str(),
    originRegion: str(),
    riskScore: dbl(),
    firstSeen: ts(),
    isActive: bool(),
    postId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInvestigationCase = defineObject({
  apiName: "InvestigationCase",
  displayName: "Investigation Case",
  pluralDisplayName: "Investigation Cases",
  description: "A formal case mandate opened by the Tadori system to investigate a threat cluster.",
  primaryKeyPropertyApiName: "caseId",
  titlePropertyApiName: "caseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    caseId: str(),
    mandateTitle: str(),
    status: str(),
    openedAt: ts(),
    priority: int(),
    charterGatePassed: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAttributionFinding = defineObject({
  apiName: "AttributionFinding",
  displayName: "Attribution Finding",
  pluralDisplayName: "Attribution Findings",
  description: "An attribution result linking a threat actor to a specific action or infrastructure.",
  primaryKeyPropertyApiName: "findingId",
  titlePropertyApiName: "findingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    findingId: str(),
    confidence: dbl(),
    method: str(),
    evidenceHash: str(),
    determinedAt: ts(),
    caseId: str(),
    reviewId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTraceReport = defineObject({
  apiName: "TraceReport",
  displayName: "Trace Report",
  pluralDisplayName: "Trace Reports",
  description: "A Malak trace report documenting the full path of a threat through the mesh.",
  primaryKeyPropertyApiName: "reportId",
  titlePropertyApiName: "reportId",
  implementsInterfaces: interfaceMapping,
  properties: {
    reportId: str(),
    traceDepth: int(),
    sourceNode: str(),
    destinationNode: str(),
    generatedAt: ts(),
    isComplete: bool(),
    findingId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialVector = defineObject({
  apiName: "SocialVector",
  displayName: "Social Vector",
  pluralDisplayName: "Social Vectors",
  description: "A social media post or signal ingested from the social method pipeline.",
  primaryKeyPropertyApiName: "postId",
  titlePropertyApiName: "postId",
  implementsInterfaces: interfaceMapping,
  properties: {
    postId: str(),
    platform: str(),
    contentHash: str(),
    postedAt: ts(),
    ingestedAt: ts(),
    isFlagged: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSilenTadoriReview = defineObject({
  apiName: "SilenTadoriReview",
  displayName: "Silen Tadori Review",
  pluralDisplayName: "Silen Tadori Reviews",
  description: "A review record produced by the Silen Tadori process for quality assurance on findings.",
  primaryKeyPropertyApiName: "reviewId",
  titlePropertyApiName: "reviewId",
  implementsInterfaces: interfaceMapping,
  properties: {
    reviewId: str(),
    reviewerId: str(),
    verdict: str(),
    reviewedAt: ts(),
    notes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkActorAttributedToCase = defineLink({
  apiName: "actorAttributedToCase",
  one: {
    object: objThreatActor,
    metadata: {
      apiName: "attributedCases",
      displayName: "attributedCases",
      pluralDisplayName: "attributedCases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInvestigationCase,
    metadata: {
      apiName: "actor",
      displayName: "actor",
      pluralDisplayName: "actor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCaseHasFinding = defineLink({
  apiName: "caseHasFinding",
  one: {
    object: objInvestigationCase,
    metadata: {
      apiName: "findings",
      displayName: "findings",
      pluralDisplayName: "findings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAttributionFinding,
    metadata: {
      apiName: "case",
      displayName: "case",
      pluralDisplayName: "case",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "caseId",
});

export const linkFindingTracedByReport = defineLink({
  apiName: "findingTracedByReport",
  one: {
    object: objAttributionFinding,
    metadata: {
      apiName: "traceReports",
      displayName: "traceReports",
      pluralDisplayName: "traceReports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTraceReport,
    metadata: {
      apiName: "finding",
      displayName: "finding",
      pluralDisplayName: "finding",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "findingId",
});

export const linkSocialVectorLinkedToActor = defineLink({
  apiName: "socialVectorLinkedToActor",
  one: {
    object: objSocialVector,
    metadata: {
      apiName: "linkedActors",
      displayName: "linkedActors",
      pluralDisplayName: "linkedActors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objThreatActor,
    metadata: {
      apiName: "socialVector",
      displayName: "socialVector",
      pluralDisplayName: "socialVector",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "postId",
});

export const linkReviewCoversFinding = defineLink({
  apiName: "reviewCoversFinding",
  one: {
    object: objSilenTadoriReview,
    metadata: {
      apiName: "coveredFindings",
      displayName: "coveredFindings",
      pluralDisplayName: "coveredFindings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAttributionFinding,
    metadata: {
      apiName: "review",
      displayName: "review",
      pluralDisplayName: "review",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "reviewId",
});

export const actionIngestThreatActor = defineCreateObjectAction({
  objectType: objThreatActor,
  apiName: "ingest-threat-actor",
  displayName: "Ingest Threat Actor",
  description: "Create or update a ThreatActor record from OFAC or Malak intelligence feeds.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    alias: reqStr(),
    originRegion: reqStr(),
    riskScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionOpenInvestigationCase = defineCreateObjectAction({
  objectType: objInvestigationCase,
  apiName: "open-investigation-case",
  displayName: "Open Investigation Case",
  description: "Open a new case mandate and validate charter gates before activation.",
  status: "active",
  parameterConfiguration: {
    caseId: reqStr(),
    mandateTitle: reqStr(),
    status: reqStr(),
    openedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAttributionFinding = defineCreateObjectAction({
  objectType: objAttributionFinding,
  apiName: "record-attribution-finding",
  displayName: "Record Attribution Finding",
  description: "Log an attribution result with confidence score and evidence hash.",
  status: "active",
  parameterConfiguration: {
    findingId: reqStr(),
    confidence: reqDbl(),
    method: reqStr(),
    evidenceHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateTraceReport = defineCreateObjectAction({
  objectType: objTraceReport,
  apiName: "generate-trace-report",
  displayName: "Generate Trace Report",
  description: "Produce a Malak trace report for a given attribution finding.",
  status: "active",
  parameterConfiguration: {
    reportId: reqStr(),
    traceDepth: reqInt(),
    sourceNode: reqStr(),
    destinationNode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitSilenReview = defineCreateObjectAction({
  objectType: objSilenTadoriReview,
  apiName: "submit-silen-review",
  displayName: "Submit Silen Review",
  description: "Submit a quality review verdict on an attribution finding.",
  status: "active",
  parameterConfiguration: {
    reviewId: reqStr(),
    reviewerId: reqStr(),
    verdict: reqStr(),
    reviewedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
