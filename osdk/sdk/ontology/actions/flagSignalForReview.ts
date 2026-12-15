import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagSignalForReview {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    confidenceLevel: {
      displayName: 'ConfidenceLevel';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    derivedAt: {
      displayName: 'DerivedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isReviewable: {
      displayName: 'IsReviewable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    observationText: {
      displayName: 'ObservationText';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    signalCategory: {
      displayName: 'SignalCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    signalId: {
      displayName: 'SignalId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Marks an existing Well-Becoming signal as requiring human review before any downstream consideration, reinforcing the reviewable-evidence invariant.
   */
  export interface Params {
    readonly confidenceLevel: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly derivedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isReviewable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly observationText: ActionParam.PrimitiveType<'string'>;

    readonly signalCategory: ActionParam.PrimitiveType<'string'>;

    readonly signalId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks an existing Well-Becoming signal as requiring human review before any downstream consideration, reinforcing the reviewable-evidence invariant.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagSignalForReview.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagSignalForReview.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks an existing Well-Becoming signal as requiring human review before any downstream consideration, reinforcing the reviewable-evidence invariant.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} confidenceLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [derivedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isReviewable]
 * @param {ActionParam.PrimitiveType<"string">} observationText
 * @param {ActionParam.PrimitiveType<"string">} signalCategory
 * @param {ActionParam.PrimitiveType<"string">} signalId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagSignalForReview extends ActionDefinition<flagSignalForReview.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagSignalForReview';
    description: 'Marks an existing Well-Becoming signal as requiring human review before any downstream consideration, reinforcing the reviewable-evidence invariant.';
    displayName: 'Flag Signal for Review';
    modifiedEntities: {
      WellBeingSignal: {
        created: true;
        modified: false;
      };
    };
    parameters: flagSignalForReview.ParamsDefinition;
    rid: 'ri.action.flag-signal-for-review';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-signal-for-review';

    signatures: flagSignalForReview.Signatures;
  };
  apiName: 'flagSignalForReview';
  type: 'action';
  unsanitizedApiName: 'flag-signal-for-review';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagSignalForReview: flagSignalForReview = {
  apiName: 'flagSignalForReview',
  type: 'action',
  unsanitizedApiName: 'flag-signal-for-review',
  osdkMetadata: $osdkMetadata,
};
