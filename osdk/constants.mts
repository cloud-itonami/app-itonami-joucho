export const REPO_FULL_NAME = "cloud-itonami/app-itonami-joucho" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-joucho-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.jouchowellbecomingsignals" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiJoucho" as const;
export const ONTOLOGY_DISPLAY_NAME = "Joucho Well-Becoming Signal Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for Joucho, a signal-producing organ of the Tamaki artificial organism that derives advisory Well-Becoming observations about places, meals, products, buildings, and services without ever bec" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/joucho-well-becoming-signals-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "WellBeingSignal": "signalId",
  "SubjectPlace": "placeId",
  "SubjectMeal": "mealId",
  "SubjectProduct": "productId",
  "TamakiGovernanceBoundary": "boundaryId",
  "JouchoActorIdentity": "actorId"
} as const;
export const ACTION_BINDINGS = {
  "derive-well-becoming-signal": {
    "objectType": "WellBeingSignal",
    "primaryKey": "signalId"
  },
  "flag-signal-for-review": {
    "objectType": "WellBeingSignal",
    "primaryKey": "signalId"
  },
  "register-subject-place": {
    "objectType": "SubjectPlace",
    "primaryKey": "placeId"
  },
  "enforce-governance-boundary": {
    "objectType": "TamakiGovernanceBoundary",
    "primaryKey": "boundaryId"
  },
  "renew-actor-identity": {
    "objectType": "JouchoActorIdentity",
    "primaryKey": "actorId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
