import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchSosAlert {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dispatchedAt: {
      displayName: 'DispatchedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dispatchId: {
      displayName: 'DispatchId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isAcknowledged: {
      displayName: 'IsAcknowledged';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    priority: {
      displayName: 'Priority';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    signalId: {
      displayName: 'SignalId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    targetQueue: {
      displayName: 'TargetQueue';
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
   * Routes a flagged signal to an analyst queue with the specified priority level.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dispatchedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dispatchId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAcknowledged?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly priority: ActionParam.PrimitiveType<'integer'>;

    readonly signalId?: ActionParam.PrimitiveType<'string'> | null;

    readonly targetQueue: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Routes a flagged signal to an analyst queue with the specified priority level.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchSosAlert.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchSosAlert.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Routes a flagged signal to an analyst queue with the specified priority level.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} dispatchedAt
 * @param {ActionParam.PrimitiveType<"string">} dispatchId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAcknowledged]
 * @param {ActionParam.PrimitiveType<"integer">} priority
 * @param {ActionParam.PrimitiveType<"string">} [signalId]
 * @param {ActionParam.PrimitiveType<"string">} targetQueue
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchSosAlert extends ActionDefinition<dispatchSosAlert.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchSosAlert';
    description: 'Routes a flagged signal to an analyst queue with the specified priority level.';
    displayName: 'Dispatch SOS Alert';
    modifiedEntities: {
      SosDispatch: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchSosAlert.ParamsDefinition;
    rid: 'ri.action.dispatch-sos-alert';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-sos-alert';

    signatures: dispatchSosAlert.Signatures;
  };
  apiName: 'dispatchSosAlert';
  type: 'action';
  unsanitizedApiName: 'dispatch-sos-alert';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchSosAlert: dispatchSosAlert = {
  apiName: 'dispatchSosAlert',
  type: 'action',
  unsanitizedApiName: 'dispatch-sos-alert',
  osdkMetadata: $osdkMetadata,
};
