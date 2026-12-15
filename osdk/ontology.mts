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
  description: "Common governed interface for cloud-itonami/app-itonami-joucho under ADR-2608130100 and ADR-0093.",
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

export const objWellBeingSignal = defineObject({
  apiName: "WellBeingSignal",
  displayName: "Well-Becoming Signal",
  pluralDisplayName: "Well-Becoming Signals",
  description: "An advisory observation derived by Joucho about a subject's Well-Becoming experience. Signals are reviewable evidence and must never become a score of a person, an adherent rank, o",
  primaryKeyPropertyApiName: "signalId",
  titlePropertyApiName: "signalId",
  implementsInterfaces: interfaceMapping,
  properties: {
    signalId: str(),
    signalCategory: str(),
    observationText: str(),
    confidenceLevel: dbl(),
    isReviewable: bool(),
    derivedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSubjectPlace = defineObject({
  apiName: "SubjectPlace",
  displayName: "Subject Place",
  pluralDisplayName: "Subject Places",
  description: "A geographic or built location that serves as the subject of a Well-Becoming signal. Places are observed, never adjudicated by Joucho.",
  primaryKeyPropertyApiName: "placeId",
  titlePropertyApiName: "placeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    placeId: str(),
    placeName: str(),
    placeType: str(),
    latitude: dbl(),
    longitude: dbl(),
    isRegistered: bool(),
    signalId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSubjectMeal = defineObject({
  apiName: "SubjectMeal",
  displayName: "Subject Meal",
  pluralDisplayName: "Subject Meals",
  description: "A meal or food event observed by Joucho for Well-Becoming signal derivation. Meals are advisory subjects, not governance targets.",
  primaryKeyPropertyApiName: "mealId",
  titlePropertyApiName: "mealId",
  implementsInterfaces: interfaceMapping,
  properties: {
    mealId: str(),
    mealName: str(),
    cuisineType: str(),
    servingCount: int(),
    isSeasonal: bool(),
    servedAt: ts(),
    signalId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSubjectProduct = defineObject({
  apiName: "SubjectProduct",
  displayName: "Subject Product",
  pluralDisplayName: "Subject Products",
  description: "A product or good observed by Joucho for Well-Becoming signal derivation. Products are advisory subjects within the Tamaki organism.",
  primaryKeyPropertyApiName: "productId",
  titlePropertyApiName: "productId",
  implementsInterfaces: interfaceMapping,
  properties: {
    productId: str(),
    productName: str(),
    productCategory: str(),
    unitPrice: dbl(),
    isPerishable: bool(),
    lastObservedAt: ts(),
    signalId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTamakiGovernanceBoundary = defineObject({
  apiName: "TamakiGovernanceBoundary",
  displayName: "Tamaki Governance Boundary",
  pluralDisplayName: "Tamaki Governance Boundarys",
  description: "A governance boundary enforced by the Tamaki organism to ensure Joucho signals remain reviewable evidence and never become scores of persons, adherent ranks, or access/benefit deci",
  primaryKeyPropertyApiName: "boundaryId",
  titlePropertyApiName: "boundaryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    boundaryId: str(),
    boundaryName: str(),
    boundaryType: str(),
    isEnforced: bool(),
    enforcedSince: ts(),
    signalId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJouchoActorIdentity = defineObject({
  apiName: "JouchoActorIdentity",
  displayName: "Joucho Actor Identity",
  pluralDisplayName: "Joucho Actor Identitys",
  description: "The stable actor identity record for Joucho, anchored to its DID. Joucho is a signal-producing organ, not an independent adjudicator or authority.",
  primaryKeyPropertyApiName: "actorId",
  titlePropertyApiName: "actorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    actorId: str(),
    actorRole: str(),
    isAdjudicator: bool(),
    registeredAt: ts(),
    contractVersion: str(),
    signalId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkObservedAtPlace = defineLink({
  apiName: "observedAtPlace",
  one: {
    object: objWellBeingSignal,
    metadata: {
      apiName: "signalsAboutPlace",
      displayName: "signalsAboutPlace",
      pluralDisplayName: "signalsAboutPlace",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSubjectPlace,
    metadata: {
      apiName: "placesObserved",
      displayName: "placesObserved",
      pluralDisplayName: "placesObserved",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "signalId",
});

export const linkObservedAtMeal = defineLink({
  apiName: "observedAtMeal",
  one: {
    object: objWellBeingSignal,
    metadata: {
      apiName: "signalsAboutMeal",
      displayName: "signalsAboutMeal",
      pluralDisplayName: "signalsAboutMeal",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSubjectMeal,
    metadata: {
      apiName: "mealsObserved",
      displayName: "mealsObserved",
      pluralDisplayName: "mealsObserved",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "signalId",
});

export const linkObservedAtProduct = defineLink({
  apiName: "observedAtProduct",
  one: {
    object: objWellBeingSignal,
    metadata: {
      apiName: "signalsAboutProduct",
      displayName: "signalsAboutProduct",
      pluralDisplayName: "signalsAboutProduct",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSubjectProduct,
    metadata: {
      apiName: "productsObserved",
      displayName: "productsObserved",
      pluralDisplayName: "productsObserved",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "signalId",
});

export const linkGovernedByBoundary = defineLink({
  apiName: "governedByBoundary",
  one: {
    object: objWellBeingSignal,
    metadata: {
      apiName: "signalsGovernedBy",
      displayName: "signalsGovernedBy",
      pluralDisplayName: "signalsGovernedBy",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTamakiGovernanceBoundary,
    metadata: {
      apiName: "boundariesGoverning",
      displayName: "boundariesGoverning",
      pluralDisplayName: "boundariesGoverning",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "signalId",
});

export const linkIssuedByActor = defineLink({
  apiName: "issuedByActor",
  one: {
    object: objWellBeingSignal,
    metadata: {
      apiName: "signalsIssuedBy",
      displayName: "signalsIssuedBy",
      pluralDisplayName: "signalsIssuedBy",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJouchoActorIdentity,
    metadata: {
      apiName: "actorIdentity",
      displayName: "actorIdentity",
      pluralDisplayName: "actorIdentity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "signalId",
});

export const actionDeriveWellBecomingSignal = defineCreateObjectAction({
  objectType: objWellBeingSignal,
  apiName: "derive-well-becoming-signal",
  displayName: "Derive Well-Becoming Signal",
  description: "Creates a new advisory Well-Becoming signal about a subject place, meal, product, or service. The signal is reviewable evidence and must never become a score of a person or a gover",
  status: "active",
  parameterConfiguration: {
    signalId: reqStr(),
    signalCategory: reqStr(),
    observationText: reqStr(),
    confidenceLevel: reqDbl(),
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
  description: "Marks an existing Well-Becoming signal as requiring human review before any downstream consideration, reinforcing the reviewable-evidence invariant.",
  status: "active",
  parameterConfiguration: {
    signalId: reqStr(),
    signalCategory: reqStr(),
    observationText: reqStr(),
    confidenceLevel: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterSubjectPlace = defineCreateObjectAction({
  objectType: objSubjectPlace,
  apiName: "register-subject-place",
  displayName: "Register Subject Place",
  description: "Registers a new place as an observable subject for Joucho Well-Becoming signal derivation.",
  status: "active",
  parameterConfiguration: {
    placeId: reqStr(),
    placeName: reqStr(),
    placeType: reqStr(),
    latitude: reqDbl(),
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
  description: "Activates or updates enforcement of a Tamaki governance boundary to prevent signal misuse as scores of persons, adherent ranks, or access/benefit decisions.",
  status: "active",
  parameterConfiguration: {
    boundaryId: reqStr(),
    boundaryName: reqStr(),
    boundaryType: reqStr(),
    isEnforced: reqBool(),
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
  description: "Renews or updates the stable DID-based actor identity record for Joucho, confirming continued signal-producing role within the Tamaki organism.",
  status: "active",
  parameterConfiguration: {
    actorId: reqStr(),
    actorRole: reqStr(),
    isAdjudicator: reqBool(),
    registeredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
