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

export const objJouchoActorIdentity = defineObject({
  apiName: "JouchoActorIdentity",
  displayName: "Joucho Actor Identity",
  pluralDisplayName: "Joucho Actor Identitys",
  description: "Stable DID-based identity record for the Joucho actor within the Tamaki organism, anchoring all derived signal provenance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    didIdentifier: str(),
    registrationTimestamp: ts(),
    renewalCount: int(),
    identityActive: bool(),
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

export const objSubjectPlace = defineObject({
  apiName: "SubjectPlace",
  displayName: "Subject Place",
  pluralDisplayName: "Subject Places",
  description: "A registered place (building, venue, or geographic location) under observation by Joucho for Well-Becoming signal derivation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    placeName: str(),
    placeCategory: str(),
    registrationTimestamp: ts(),
    observationActive: bool(),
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

export const objSubjectMeal = defineObject({
  apiName: "SubjectMeal",
  displayName: "Subject Meal",
  pluralDisplayName: "Subject Meals",
  description: "A registered meal or food service event under observation by Joucho for Well-Becoming signal derivation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    mealName: str(),
    mealCategory: str(),
    registrationTimestamp: ts(),
    observationActive: bool(),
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

export const objSubjectProduct = defineObject({
  apiName: "SubjectProduct",
  displayName: "Subject Product",
  pluralDisplayName: "Subject Products",
  description: "A registered product or service under observation by Joucho for Well-Becoming signal derivation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    productName: str(),
    productCategory: str(),
    registrationTimestamp: ts(),
    observationActive: bool(),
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

export const objWellBeingSignal = defineObject({
  apiName: "WellBeingSignal",
  displayName: "Well-Becoming Signal",
  pluralDisplayName: "Well-Becoming Signals",
  description: "An advisory Well-Becoming observation derived by Joucho about a subject entity; never constitutes a score of a person or an access/benefit decision.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    signalScore: dbl(),
    signalTimestamp: ts(),
    reviewStatus: str(),
    isAdvisoryOnly: bool(),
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

export const objTamakiGovernanceBoundary = defineObject({
  apiName: "TamakiGovernanceBoundary",
  displayName: "Tamaki Governance Boundary",
  pluralDisplayName: "Tamaki Governance Boundarys",
  description: "A governance boundary record enforcing that Joucho signals remain reviewable evidence and never become authority decisions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    boundaryType: str(),
    enforcementTimestamp: ts(),
    statusLabel: str(),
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

export const linkSubjectPlaceSignal = defineLink({
  apiName: "subjectPlaceSignal",
  one: {
    object: objSubjectPlace,
    metadata: {
      apiName: "derivedSignals",
      displayName: "derivedSignals",
      pluralDisplayName: "derivedSignals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWellBeingSignal,
    metadata: {
      apiName: "observedPlace",
      displayName: "observedPlace",
      pluralDisplayName: "observedPlace",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSubjectMealSignal = defineLink({
  apiName: "subjectMealSignal",
  one: {
    object: objSubjectMeal,
    metadata: {
      apiName: "derivedSignals",
      displayName: "derivedSignals",
      pluralDisplayName: "derivedSignals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWellBeingSignal,
    metadata: {
      apiName: "observedMeal",
      displayName: "observedMeal",
      pluralDisplayName: "observedMeal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSubjectProductSignal = defineLink({
  apiName: "subjectProductSignal",
  one: {
    object: objSubjectProduct,
    metadata: {
      apiName: "derivedSignals",
      displayName: "derivedSignals",
      pluralDisplayName: "derivedSignals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWellBeingSignal,
    metadata: {
      apiName: "observedProduct",
      displayName: "observedProduct",
      pluralDisplayName: "observedProduct",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorIdentitySignal = defineLink({
  apiName: "actorIdentitySignal",
  one: {
    object: objJouchoActorIdentity,
    metadata: {
      apiName: "producedSignals",
      displayName: "producedSignals",
      pluralDisplayName: "producedSignals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWellBeingSignal,
    metadata: {
      apiName: "producingActor",
      displayName: "producingActor",
      pluralDisplayName: "producingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernanceBoundarySignal = defineLink({
  apiName: "governanceBoundarySignal",
  one: {
    object: objTamakiGovernanceBoundary,
    metadata: {
      apiName: "governedSignals",
      displayName: "governedSignals",
      pluralDisplayName: "governedSignals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWellBeingSignal,
    metadata: {
      apiName: "governingBoundary",
      displayName: "governingBoundary",
      pluralDisplayName: "governingBoundary",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "jouchoWellBecomingSignalsToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "jouchoWellBecomingSignalsGovernedRecords",
      displayName: "jouchoWellBecomingSignalsGovernedRecords",
      pluralDisplayName: "jouchoWellBecomingSignalsGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJouchoActorIdentity,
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
  apiName: "jouchoWellBecomingSignalsToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "jouchoWellBecomingSignalsDomainItems",
      displayName: "jouchoWellBecomingSignalsDomainItems",
      pluralDisplayName: "jouchoWellBecomingSignalsDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJouchoActorIdentity,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterSubjectPlace = defineCreateObjectAction({
  objectType: objSubjectPlace,
  apiName: "register-subject-place",
  displayName: "Register Subject Place",
  description: "Registers a new place for Well-Becoming signal observation by Joucho.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    placeName: reqStr(),
    placeCategory: reqStr(),
    registrationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeriveWellBecomingSignal = defineCreateObjectAction({
  objectType: objWellBeingSignal,
  apiName: "derive-well-becoming-signal",
  displayName: "Derive Well-Becoming Signal",
  description: "Derives an advisory Well-Becoming observation signal about a subject entity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    signalScore: reqDbl(),
    signalTimestamp: reqTs(),
    reviewStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagSignalForReview = defineCreateObjectAction({
  objectType: objWellBeingSignal,
  apiName: "flag-signal-for-review",
  displayName: "Flag Signal for Review",
  description: "Flags a derived signal for human review before any downstream consideration.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    signalScore: reqDbl(),
    signalTimestamp: reqTs(),
    reviewStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnforceGovernanceBoundary = defineCreateObjectAction({
  objectType: objTamakiGovernanceBoundary,
  apiName: "enforce-governance-boundary",
  displayName: "Enforce Governance Boundary",
  description: "Applies or updates a governance boundary enforcement on derived signals.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    boundaryType: reqStr(),
    enforcementTimestamp: reqTs(),
    statusLabel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenewActorIdentity = defineCreateObjectAction({
  objectType: objJouchoActorIdentity,
  apiName: "renew-actor-identity",
  displayName: "Renew Actor Identity",
  description: "Renews the DID-based actor identity to maintain signal provenance validity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    didIdentifier: reqStr(),
    registrationTimestamp: reqTs(),
    renewalCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
