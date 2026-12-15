import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleRestockingOperation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    catalogCode: {
      displayName: 'CatalogCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    contentRating: {
      displayName: 'ContentRating';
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastRestockedAt: {
      displayName: 'LastRestockedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    mediaTitle: {
      displayName: 'MediaTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    stockCount: {
      displayName: 'StockCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Schedules a restocking operation for an inventory item, updating stock count and last-restocked timestamp.
   */
  export interface Params {
    readonly catalogCode: ActionParam.PrimitiveType<'string'>;

    readonly contentRating: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastRestockedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly mediaTitle: ActionParam.PrimitiveType<'string'>;

    readonly stockCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Schedules a restocking operation for an inventory item, updating stock count and last-restocked timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleRestockingOperation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleRestockingOperation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Schedules a restocking operation for an inventory item, updating stock count and last-restocked timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} catalogCode
 * @param {ActionParam.PrimitiveType<"string">} contentRating
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastRestockedAt]
 * @param {ActionParam.PrimitiveType<"string">} mediaTitle
 * @param {ActionParam.PrimitiveType<"integer">} [stockCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scheduleRestockingOperation extends ActionDefinition<scheduleRestockingOperation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleRestockingOperation';
    description: 'Schedules a restocking operation for an inventory item, updating stock count and last-restocked timestamp.';
    displayName: 'Schedule Restocking Operation';
    modifiedEntities: {
      InventoryItem: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleRestockingOperation.ParamsDefinition;
    rid: 'ri.action.schedule-restocking-operation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-restocking-operation';

    signatures: scheduleRestockingOperation.Signatures;
  };
  apiName: 'scheduleRestockingOperation';
  type: 'action';
  unsanitizedApiName: 'schedule-restocking-operation';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleRestockingOperation: scheduleRestockingOperation = {
  apiName: 'scheduleRestockingOperation',
  type: 'action',
  unsanitizedApiName: 'schedule-restocking-operation',
  osdkMetadata: $osdkMetadata,
};
