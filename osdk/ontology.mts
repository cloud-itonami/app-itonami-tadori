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

export const objThreatActor = defineObject({
  apiName: "ThreatActor",
  displayName: "Threat Actor",
  pluralDisplayName: "Threat Actors",
  description: "A tracked adversary entity ingested from threat intelligence feeds, OFAC listings, or Malak trace reports.",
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

export const objInvestigationCase = defineObject({
  apiName: "InvestigationCase",
  displayName: "Investigation Case",
  pluralDisplayName: "Investigation Cases",
  description: "An open or closed case mandating attribution and trace analysis against one or more threat actors.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    caseTitle: str(),
    status: str(),
    mandateDigest: str(),
    openedAt: ts(),
    closedAt: ts(),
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

export const objAttributionFinding = defineObject({
  apiName: "AttributionFinding",
  displayName: "Attribution Finding",
  pluralDisplayName: "Attribution Findings",
  description: "A discrete attribution result linking a threat actor to a specific social vector or infrastructure node.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    confidence: dbl(),
    method: str(),
    findingTimestamp: ts(),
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

export const objSocialVector = defineObject({
  apiName: "SocialVector",
  displayName: "Social Vector",
  pluralDisplayName: "Social Vectors",
  description: "A social media post or channel tracked through the state machine for adversary communication monitoring.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    platform: str(),
    postContentDigest: str(),
    stateMachineState: str(),
    capturedAt: ts(),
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

export const objTraceReport = defineObject({
  apiName: "TraceReport",
  displayName: "Trace Report",
  pluralDisplayName: "Trace Reports",
  description: "A Malak trace report artifact documenting the full attribution chain from intake to finding.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    traceChainDigest: str(),
    nodeCount: int(),
    generatedAt: ts(),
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

export const objSilenTadoriReview = defineObject({
  apiName: "SilenTadoriReview",
  displayName: "Silen Tadori Review",
  pluralDisplayName: "Silen Tadori Reviews",
  description: "A governance review artifact recording Silen-mode oversight decisions on trace and attribution outputs.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reviewerId: str(),
    decision: str(),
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

export const linkCaseTargetsActor = defineLink({
  apiName: "caseTargetsActor",
  one: {
    object: objInvestigationCase,
    metadata: {
      apiName: "targetedActors",
      displayName: "targetedActors",
      pluralDisplayName: "targetedActors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objThreatActor,
    metadata: {
      apiName: "targetingCase",
      displayName: "targetingCase",
      pluralDisplayName: "targetingCase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorLinkedToVector = defineLink({
  apiName: "actorLinkedToVector",
  one: {
    object: objThreatActor,
    metadata: {
      apiName: "associatedVectors",
      displayName: "associatedVectors",
      pluralDisplayName: "associatedVectors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSocialVector,
    metadata: {
      apiName: "associatedActor",
      displayName: "associatedActor",
      pluralDisplayName: "associatedActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFindingAttributesActor = defineLink({
  apiName: "findingAttributesActor",
  one: {
    object: objAttributionFinding,
    metadata: {
      apiName: "attributedActors",
      displayName: "attributedActors",
      pluralDisplayName: "attributedActors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objThreatActor,
    metadata: {
      apiName: "attributingFinding",
      displayName: "attributingFinding",
      pluralDisplayName: "attributingFinding",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReportCoversCase = defineLink({
  apiName: "reportCoversCase",
  one: {
    object: objTraceReport,
    metadata: {
      apiName: "coveredCases",
      displayName: "coveredCases",
      pluralDisplayName: "coveredCases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInvestigationCase,
    metadata: {
      apiName: "coveringReport",
      displayName: "coveringReport",
      pluralDisplayName: "coveringReport",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReviewGatesReport = defineLink({
  apiName: "reviewGatesReport",
  one: {
    object: objSilenTadoriReview,
    metadata: {
      apiName: "gatedReports",
      displayName: "gatedReports",
      pluralDisplayName: "gatedReports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTraceReport,
    metadata: {
      apiName: "gatingReview",
      displayName: "gatingReview",
      pluralDisplayName: "gatingReview",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "tadoriThreatTraceToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "tadoriThreatTraceGovernedRecords",
      displayName: "tadoriThreatTraceGovernedRecords",
      pluralDisplayName: "tadoriThreatTraceGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objThreatActor,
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
  apiName: "tadoriThreatTraceToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "tadoriThreatTraceDomainItems",
      displayName: "tadoriThreatTraceDomainItems",
      pluralDisplayName: "tadoriThreatTraceDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objThreatActor,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionIngestThreatActor = defineCreateObjectAction({
  objectType: objThreatActor,
  apiName: "ingest-threat-actor",
  displayName: "Ingest Threat Actor",
  description: "Create a new ThreatActor record from an ingested intelligence feed or OFAC listing.",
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
  description: "Open a new investigation case with a charter mandate digest and initial status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    caseTitle: reqStr(),
    status: reqStr(),
    mandateDigest: reqStr(),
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
  description: "Record a new attribution finding linking an actor to a social vector or infrastructure node.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    confidence: reqDbl(),
    method: reqStr(),
    findingTimestamp: reqTs(),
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
  description: "Generate a Malak trace report artifact from the current attribution chain for a case.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    traceChainDigest: reqStr(),
    nodeCount: reqInt(),
    generatedAt: reqTs(),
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
  description: "Submit a Silen-mode governance review decision on a pending trace report.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reviewerId: reqStr(),
    decision: reqStr(),
    reviewedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
