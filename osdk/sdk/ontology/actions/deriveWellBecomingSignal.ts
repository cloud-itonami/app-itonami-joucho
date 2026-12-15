import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deriveWellBecomingSignal {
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
   * Creates a new advisory Well-Becoming signal about a subject place, meal, product, or service. The signal is reviewable evidence and must never become a score of a person or a gover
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
     * Creates a new advisory Well-Becoming signal about a subject place, meal, product, or service. The signal is reviewable evidence and must never become a score of a person or a gover
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deriveWellBecomingSignal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deriveWellBecomingSignal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new advisory Well-Becoming signal about a subject place, meal, product, or service. The signal is reviewable evidence and must never become a score of a person or a gover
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
export interface deriveWellBecomingSignal extends ActionDefinition<deriveWellBecomingSignal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deriveWellBecomingSignal';
    description: 'Creates a new advisory Well-Becoming signal about a subject place, meal, product, or service. The signal is reviewable evidence and must never become a score of a person or a gover';
    displayName: 'Derive Well-Becoming Signal';
    modifiedEntities: {
      WellBeingSignal: {
        created: true;
        modified: false;
      };
    };
    parameters: deriveWellBecomingSignal.ParamsDefinition;
    rid: 'ri.action.derive-well-becoming-signal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'derive-well-becoming-signal';

    signatures: deriveWellBecomingSignal.Signatures;
  };
  apiName: 'deriveWellBecomingSignal';
  type: 'action';
  unsanitizedApiName: 'derive-well-becoming-signal';
  osdkMetadata: typeof $osdkMetadata;
}

export const deriveWellBecomingSignal: deriveWellBecomingSignal = {
  apiName: 'deriveWellBecomingSignal',
  type: 'action',
  unsanitizedApiName: 'derive-well-becoming-signal',
  osdkMetadata: $osdkMetadata,
};
