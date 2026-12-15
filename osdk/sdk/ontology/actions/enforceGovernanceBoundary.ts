import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace enforceGovernanceBoundary {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    boundaryId: {
      displayName: 'BoundaryId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    boundaryName: {
      displayName: 'BoundaryName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    boundaryType: {
      displayName: 'BoundaryType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    enforcedSince: {
      displayName: 'EnforcedSince';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    isEnforced: {
      displayName: 'IsEnforced';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    signalId: {
      displayName: 'SignalId';
      multiplicity: false;
      nullable: true;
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
   * Activates or updates enforcement of a Tamaki governance boundary to prevent signal misuse as scores of persons, adherent ranks, or access/benefit decisions.
   */
  export interface Params {
    readonly boundaryId: ActionParam.PrimitiveType<'string'>;

    readonly boundaryName: ActionParam.PrimitiveType<'string'>;

    readonly boundaryType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enforcedSince?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEnforced: ActionParam.PrimitiveType<'boolean'>;

    readonly signalId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Activates or updates enforcement of a Tamaki governance boundary to prevent signal misuse as scores of persons, adherent ranks, or access/benefit decisions.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: enforceGovernanceBoundary.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<enforceGovernanceBoundary.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Activates or updates enforcement of a Tamaki governance boundary to prevent signal misuse as scores of persons, adherent ranks, or access/benefit decisions.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} boundaryId
 * @param {ActionParam.PrimitiveType<"string">} boundaryName
 * @param {ActionParam.PrimitiveType<"string">} boundaryType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [enforcedSince]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isEnforced
 * @param {ActionParam.PrimitiveType<"string">} [signalId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface enforceGovernanceBoundary extends ActionDefinition<enforceGovernanceBoundary.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'enforceGovernanceBoundary';
    description: 'Activates or updates enforcement of a Tamaki governance boundary to prevent signal misuse as scores of persons, adherent ranks, or access/benefit decisions.';
    displayName: 'Enforce Governance Boundary';
    modifiedEntities: {
      TamakiGovernanceBoundary: {
        created: true;
        modified: false;
      };
    };
    parameters: enforceGovernanceBoundary.ParamsDefinition;
    rid: 'ri.action.enforce-governance-boundary';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'enforce-governance-boundary';

    signatures: enforceGovernanceBoundary.Signatures;
  };
  apiName: 'enforceGovernanceBoundary';
  type: 'action';
  unsanitizedApiName: 'enforce-governance-boundary';
  osdkMetadata: typeof $osdkMetadata;
}

export const enforceGovernanceBoundary: enforceGovernanceBoundary = {
  apiName: 'enforceGovernanceBoundary',
  type: 'action',
  unsanitizedApiName: 'enforce-governance-boundary',
  osdkMetadata: $osdkMetadata,
};
