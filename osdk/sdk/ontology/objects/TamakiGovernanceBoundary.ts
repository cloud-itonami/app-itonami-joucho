import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { WellBeingSignal } from './WellBeingSignal.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace TamakiGovernanceBoundary {
  export type PropertyKeys =
    | 'boundaryId'
    | 'boundaryName'
    | 'boundaryType'
    | 'createdAt'
    | 'egressPermitted'
    | 'enforcedSince'
    | 'executionMode'
    | 'governanceStatus'
    | 'isEnforced'
    | 'signalId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly boundariesGoverning: $SingleLinkAccessor<WellBeingSignal>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BoundaryId'
     */
    readonly boundaryId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'BoundaryName'
     */
    readonly boundaryName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BoundaryType'
     */
    readonly boundaryType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EnforcedSince'
     */
    readonly enforcedSince: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsEnforced'
     */
    readonly isEnforced: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SignalId'
     */
    readonly signalId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<TamakiGovernanceBoundary, TamakiGovernanceBoundary.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TamakiGovernanceBoundary.Props = keyof TamakiGovernanceBoundary.Props,
  > = $Osdk.Instance<TamakiGovernanceBoundary, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TamakiGovernanceBoundary.Props = keyof TamakiGovernanceBoundary.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TamakiGovernanceBoundary extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TamakiGovernanceBoundary';
  primaryKeyApiName: 'boundaryId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TamakiGovernanceBoundary.ObjectSet;
    props: TamakiGovernanceBoundary.Props;
    linksType: TamakiGovernanceBoundary.Links;
    strictProps: TamakiGovernanceBoundary.StrictProps;
    requiredProps: 'boundaryId';
    apiName: 'TamakiGovernanceBoundary';
    description: 'A governance boundary enforced by the Tamaki organism to ensure Joucho signals remain reviewable evidence and never become scores of persons, adherent ranks, or access/benefit deci';
    displayName: 'Tamaki Governance Boundary';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      boundariesGoverning: $ObjectMetadata.Link<WellBeingSignal, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'boundaryId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BoundaryId'
       */
      boundaryId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BoundaryName'
       */
      boundaryName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BoundaryType'
       */
      boundaryType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EnforcedSince'
       */
      enforcedSince: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsEnforced'
       */
      isEnforced: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SignalId'
       */
      signalId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.TamakiGovernanceBoundary';
    status: 'ACTIVE';
    titleProperty: 'boundaryId';
    type: 'object';
    visibility: undefined;
  };
}

export const TamakiGovernanceBoundary = {
  type: 'object',
  apiName: 'TamakiGovernanceBoundary',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'boundaryId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TamakiGovernanceBoundary',
  },
} satisfies TamakiGovernanceBoundary & { internalDoNotUseMetadata: { rid: string } } as TamakiGovernanceBoundary;
