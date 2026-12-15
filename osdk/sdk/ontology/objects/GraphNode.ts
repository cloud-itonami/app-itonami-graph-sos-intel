import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SosSignal } from './SosSignal.js';
import type { IntelCorrelation } from './IntelCorrelation.js';
import type { GraphEdge } from './GraphEdge.js';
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

export namespace GraphNode {
  export type PropertyKeys =
    | 'correlationId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'lastSeenAt'
    | 'nodeId'
    | 'nodeLabel'
    | 'nodeType'
    | 'trustScore'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly correlation: $SingleLinkAccessor<IntelCorrelation>;
    readonly outgoingEdges: GraphEdge.ObjectSet;
    readonly signals: SosSignal.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CorrelationId'
     */
    readonly correlationId: $PropType['string'] | undefined;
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
     *   display name: 'LastSeenAt'
     */
    readonly lastSeenAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NodeId'
     */
    readonly nodeId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'NodeLabel'
     */
    readonly nodeLabel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NodeType'
     */
    readonly nodeType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TrustScore'
     */
    readonly trustScore: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<GraphNode, GraphNode.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GraphNode.Props = keyof GraphNode.Props,
  > = $Osdk.Instance<GraphNode, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GraphNode.Props = keyof GraphNode.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface GraphNode extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'GraphNode';
  primaryKeyApiName: 'nodeId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: GraphNode.ObjectSet;
    props: GraphNode.Props;
    linksType: GraphNode.Links;
    strictProps: GraphNode.StrictProps;
    requiredProps: 'nodeId';
    apiName: 'GraphNode';
    description: 'An entity or actor represented as a node within the intelligence graph.';
    displayName: 'Graph Node';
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
      correlation: $ObjectMetadata.Link<IntelCorrelation, false>;
      outgoingEdges: $ObjectMetadata.Link<GraphEdge, true>;
      signals: $ObjectMetadata.Link<SosSignal, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'nodeId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CorrelationId'
       */
      correlationId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'LastSeenAt'
       */
      lastSeenAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NodeId'
       */
      nodeId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NodeLabel'
       */
      nodeLabel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NodeType'
       */
      nodeType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TrustScore'
       */
      trustScore: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.GraphNode';
    status: 'ACTIVE';
    titleProperty: 'nodeId';
    type: 'object';
    visibility: undefined;
  };
}

export const GraphNode = {
  type: 'object',
  apiName: 'GraphNode',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'nodeId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.GraphNode',
  },
} satisfies GraphNode & { internalDoNotUseMetadata: { rid: string } } as GraphNode;
