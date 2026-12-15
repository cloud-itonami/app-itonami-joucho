import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SubjectPlace } from './SubjectPlace.js';
import type { SubjectMeal } from './SubjectMeal.js';
import type { SubjectProduct } from './SubjectProduct.js';
import type { TamakiGovernanceBoundary } from './TamakiGovernanceBoundary.js';
import type { JouchoActorIdentity } from './JouchoActorIdentity.js';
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

export namespace WellBeingSignal {
  export type PropertyKeys =
    | 'confidenceLevel'
    | 'createdAt'
    | 'derivedAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isReviewable'
    | 'observationText'
    | 'signalCategory'
    | 'signalId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly signalsAboutMeal: SubjectMeal.ObjectSet;
    readonly signalsAboutPlace: SubjectPlace.ObjectSet;
    readonly signalsAboutProduct: SubjectProduct.ObjectSet;
    readonly signalsGovernedBy: TamakiGovernanceBoundary.ObjectSet;
    readonly signalsIssuedBy: JouchoActorIdentity.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ConfidenceLevel'
     */
    readonly confidenceLevel: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DerivedAt'
     */
    readonly derivedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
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
     *   display name: 'IsReviewable'
     */
    readonly isReviewable: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ObservationText'
     */
    readonly observationText: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SignalCategory'
     */
    readonly signalCategory: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SignalId'
     */
    readonly signalId: $PropType['string'];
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

  export interface ObjectSet extends $ObjectSet<WellBeingSignal, WellBeingSignal.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WellBeingSignal.Props = keyof WellBeingSignal.Props,
  > = $Osdk.Instance<WellBeingSignal, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WellBeingSignal.Props = keyof WellBeingSignal.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface WellBeingSignal extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'WellBeingSignal';
  primaryKeyApiName: 'signalId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: WellBeingSignal.ObjectSet;
    props: WellBeingSignal.Props;
    linksType: WellBeingSignal.Links;
    strictProps: WellBeingSignal.StrictProps;
    requiredProps: 'signalId';
    apiName: 'WellBeingSignal';
    description: "An advisory observation derived by Joucho about a subject's Well-Becoming experience. Signals are reviewable evidence and must never become a score of a person, an adherent rank, o";
    displayName: 'Well-Becoming Signal';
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
      signalsAboutMeal: $ObjectMetadata.Link<SubjectMeal, true>;
      signalsAboutPlace: $ObjectMetadata.Link<SubjectPlace, true>;
      signalsAboutProduct: $ObjectMetadata.Link<SubjectProduct, true>;
      signalsGovernedBy: $ObjectMetadata.Link<TamakiGovernanceBoundary, true>;
      signalsIssuedBy: $ObjectMetadata.Link<JouchoActorIdentity, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'signalId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ConfidenceLevel'
       */
      confidenceLevel: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DerivedAt'
       */
      derivedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'IsReviewable'
       */
      isReviewable: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ObservationText'
       */
      observationText: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SignalCategory'
       */
      signalCategory: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SignalId'
       */
      signalId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    rid: 'ri.WellBeingSignal';
    status: 'ACTIVE';
    titleProperty: 'signalId';
    type: 'object';
    visibility: undefined;
  };
}

export const WellBeingSignal = {
  type: 'object',
  apiName: 'WellBeingSignal',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'signalId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.WellBeingSignal',
  },
} satisfies WellBeingSignal & { internalDoNotUseMetadata: { rid: string } } as WellBeingSignal;
