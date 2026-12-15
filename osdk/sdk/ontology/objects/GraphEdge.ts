import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { GraphNode } from './GraphNode.js';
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

export namespace GraphEdge {
  export type PropertyKeys =
    | 'createdAt'
    | 'edgeId'
    | 'edgeType'
    | 'egressPermitted'
    | 'executionMode'
    | 'firstObservedAt'
    | 'governanceStatus'
    | 'isAnomalous'
    | 'nodeId'
    | 'updatedAt'
    | 'validationDigest'
    | 'weight';

  export interface Links {
    readonly sourceNode: $SingleLinkAccessor<GraphNode>;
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
     *   display name: 'EdgeId'
     */
    readonly edgeId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'EdgeType'
     */
    readonly edgeType: $PropType['string'] | undefined;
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
     *   display name: 'FirstObservedAt'
     */
    readonly firstObservedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsAnomalous'
     */
    readonly isAnomalous: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NodeId'
     */
    readonly nodeId: $PropType['string'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'Weight'
     */
    readonly weight: $PropType['double'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<GraphEdge, GraphEdge.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GraphEdge.Props = keyof GraphEdge.Props,
  > = $Osdk.Instance<GraphEdge, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GraphEdge.Props = keyof GraphEdge.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface GraphEdge extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'GraphEdge';
  primaryKeyApiName: 'edgeId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: GraphEdge.ObjectSet;
    props: GraphEdge.Props;
    linksType: GraphEdge.Links;
    strictProps: GraphEdge.StrictProps;
    requiredProps: 'edgeId';
    apiName: 'GraphEdge';
    description: 'A directed edge connecting two graph nodes, representing a relationship or interaction.';
    displayName: 'Graph Edge';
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
      sourceNode: $ObjectMetadata.Link<GraphNode, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'edgeId';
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
       *   display name: 'EdgeId'
       */
      edgeId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EdgeType'
       */
      edgeType: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'FirstObservedAt'
       */
      firstObservedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsAnomalous'
       */
      isAnomalous: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NodeId'
       */
      nodeId: $PropertyDef<'string', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'Weight'
       */
      weight: $PropertyDef<'double', 'nullable', 'single'>;
    };
    rid: 'ri.GraphEdge';
    status: 'ACTIVE';
    titleProperty: 'edgeId';
    type: 'object';
    visibility: undefined;
  };
}

export const GraphEdge = {
  type: 'object',
  apiName: 'GraphEdge',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'edgeId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.GraphEdge',
  },
} satisfies GraphEdge & { internalDoNotUseMetadata: { rid: string } } as GraphEdge;
