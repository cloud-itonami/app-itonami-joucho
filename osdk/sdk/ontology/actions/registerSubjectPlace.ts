import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerSubjectPlace {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isRegistered: {
      displayName: 'IsRegistered';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    latitude: {
      displayName: 'Latitude';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    longitude: {
      displayName: 'Longitude';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    placeId: {
      displayName: 'PlaceId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    placeName: {
      displayName: 'PlaceName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    placeType: {
      displayName: 'PlaceType';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Registers a new place as an observable subject for Joucho Well-Becoming signal derivation.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRegistered?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly latitude: ActionParam.PrimitiveType<'double'>;

    readonly longitude?: ActionParam.PrimitiveType<'double'> | null;

    readonly placeId: ActionParam.PrimitiveType<'string'>;

    readonly placeName: ActionParam.PrimitiveType<'string'>;

    readonly placeType: ActionParam.PrimitiveType<'string'>;

    readonly signalId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new place as an observable subject for Joucho Well-Becoming signal derivation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerSubjectPlace.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerSubjectPlace.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new place as an observable subject for Joucho Well-Becoming signal derivation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRegistered]
 * @param {ActionParam.PrimitiveType<"double">} latitude
 * @param {ActionParam.PrimitiveType<"double">} [longitude]
 * @param {ActionParam.PrimitiveType<"string">} placeId
 * @param {ActionParam.PrimitiveType<"string">} placeName
 * @param {ActionParam.PrimitiveType<"string">} placeType
 * @param {ActionParam.PrimitiveType<"string">} [signalId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerSubjectPlace extends ActionDefinition<registerSubjectPlace.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerSubjectPlace';
    description: 'Registers a new place as an observable subject for Joucho Well-Becoming signal derivation.';
    displayName: 'Register Subject Place';
    modifiedEntities: {
      SubjectPlace: {
        created: true;
        modified: false;
      };
    };
    parameters: registerSubjectPlace.ParamsDefinition;
    rid: 'ri.action.register-subject-place';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-subject-place';

    signatures: registerSubjectPlace.Signatures;
  };
  apiName: 'registerSubjectPlace';
  type: 'action';
  unsanitizedApiName: 'register-subject-place';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerSubjectPlace: registerSubjectPlace = {
  apiName: 'registerSubjectPlace',
  type: 'action',
  unsanitizedApiName: 'register-subject-place',
  osdkMetadata: $osdkMetadata,
};
