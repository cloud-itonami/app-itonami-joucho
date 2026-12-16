export const REPO_FULL_NAME = "cloud-itonami/app-itonami-joucho" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-joucho-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.jouchowellbecomingsignals" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiJoucho" as const;
export const ONTOLOGY_DISPLAY_NAME = "Joucho Well-Becoming Signal Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for Joucho, a signal-producing organ of the Tamaki artificial organism that derives advisory Well-Becoming observations about places, meals, products, and services while enforcing st" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "jouchoWellBecomingSignalsToRepositoryAnchor",
    "fromObject": "JouchoActorIdentity",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "jouchoWellBecomingSignalsToCanonicalParent",
    "fromObject": "JouchoActorIdentity",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/joucho-well-becoming-signals-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "JouchoActorIdentity": "entityId",
  "SubjectPlace": "entityId",
  "SubjectMeal": "entityId",
  "SubjectProduct": "entityId",
  "WellBeingSignal": "entityId",
  "TamakiGovernanceBoundary": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-subject-place": {
    "objectType": "SubjectPlace",
    "primaryKey": "entityId"
  },
  "derive-well-becoming-signal": {
    "objectType": "WellBeingSignal",
    "primaryKey": "entityId"
  },
  "flag-signal-for-review": {
    "objectType": "WellBeingSignal",
    "primaryKey": "entityId"
  },
  "enforce-governance-boundary": {
    "objectType": "TamakiGovernanceBoundary",
    "primaryKey": "entityId"
  },
  "renew-actor-identity": {
    "objectType": "JouchoActorIdentity",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
