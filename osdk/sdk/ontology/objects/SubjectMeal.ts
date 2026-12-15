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

export namespace SubjectMeal {
  export type PropertyKeys =
    | 'createdAt'
    | 'cuisineType'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isSeasonal'
    | 'mealId'
    | 'mealName'
    | 'servedAt'
    | 'servingCount'
    | 'signalId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly mealsObserved: $SingleLinkAccessor<WellBeingSignal>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CuisineType'
     */
    readonly cuisineType: $PropType['string'] | undefined;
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
     *   display name: 'IsSeasonal'
     */
    readonly isSeasonal: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MealId'
     */
    readonly mealId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'MealName'
     */
    readonly mealName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ServedAt'
     */
    readonly servedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ServingCount'
     */
    readonly servingCount: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<SubjectMeal, SubjectMeal.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SubjectMeal.Props = keyof SubjectMeal.Props,
  > = $Osdk.Instance<SubjectMeal, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SubjectMeal.Props = keyof SubjectMeal.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SubjectMeal extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SubjectMeal';
  primaryKeyApiName: 'mealId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SubjectMeal.ObjectSet;
    props: SubjectMeal.Props;
    linksType: SubjectMeal.Links;
    strictProps: SubjectMeal.StrictProps;
    requiredProps: 'mealId';
    apiName: 'SubjectMeal';
    description: 'A meal or food event observed by Joucho for Well-Becoming signal derivation. Meals are advisory subjects, not governance targets.';
    displayName: 'Subject Meal';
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
      mealsObserved: $ObjectMetadata.Link<WellBeingSignal, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'mealId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CuisineType'
       */
      cuisineType: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsSeasonal'
       */
      isSeasonal: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MealId'
       */
      mealId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MealName'
       */
      mealName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ServedAt'
       */
      servedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ServingCount'
       */
      servingCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.SubjectMeal';
    status: 'ACTIVE';
    titleProperty: 'mealId';
    type: 'object';
    visibility: undefined;
  };
}

export const SubjectMeal = {
  type: 'object',
  apiName: 'SubjectMeal',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'mealId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SubjectMeal',
  },
} satisfies SubjectMeal & { internalDoNotUseMetadata: { rid: string } } as SubjectMeal;
