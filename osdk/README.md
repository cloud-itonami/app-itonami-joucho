<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-joucho — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-joucho-v1`
- **Display Name**: Joucho Well-Becoming Signal Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `jouchoWellBecomingSignalsToRepositoryAnchor` -> `gov.RepositoryAnchor`, `jouchoWellBecomingSignalsToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `JouchoActorIdentity` (PK: `entityId`) — Stable DID-based identity record for the Joucho actor within the Tamaki organism, anchoring all derived signal provenance.
- `SubjectPlace` (PK: `entityId`) — A registered place (building, venue, or geographic location) under observation by Joucho for Well-Becoming signal derivation.
- `SubjectMeal` (PK: `entityId`) — A registered meal or food service event under observation by Joucho for Well-Becoming signal derivation.
- `SubjectProduct` (PK: `entityId`) — A registered product or service under observation by Joucho for Well-Becoming signal derivation.
- `WellBeingSignal` (PK: `entityId`) — An advisory Well-Becoming observation derived by Joucho about a subject entity; never constitutes a score of a person or an access/benefit decision.
- `TamakiGovernanceBoundary` (PK: `entityId`) — A governance boundary record enforcing that Joucho signals remain reviewable evidence and never become authority decisions.
