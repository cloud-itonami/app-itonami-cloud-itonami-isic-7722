import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logRentalRecord {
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
    isReturned: {
      displayName: 'IsReturned';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    mediaTitle: {
      displayName: 'MediaTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    rentalCode: {
      displayName: 'RentalCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    rentalDate: {
      displayName: 'RentalDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    rentalFee: {
      displayName: 'RentalFee';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    returnDate: {
      displayName: 'ReturnDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Creates a new rental record for a video tape or disk, gated by governor approval and account verification.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isReturned?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly mediaTitle: ActionParam.PrimitiveType<'string'>;

    readonly rentalCode: ActionParam.PrimitiveType<'string'>;

    readonly rentalDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly rentalFee?: ActionParam.PrimitiveType<'double'> | null;

    readonly returnDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new rental record for a video tape or disk, gated by governor approval and account verification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logRentalRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logRentalRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new rental record for a video tape or disk, gated by governor approval and account verification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isReturned]
 * @param {ActionParam.PrimitiveType<"string">} mediaTitle
 * @param {ActionParam.PrimitiveType<"string">} rentalCode
 * @param {ActionParam.PrimitiveType<"timestamp">} rentalDate
 * @param {ActionParam.PrimitiveType<"double">} [rentalFee]
 * @param {ActionParam.PrimitiveType<"timestamp">} [returnDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logRentalRecord extends ActionDefinition<logRentalRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logRentalRecord';
    description: 'Creates a new rental record for a video tape or disk, gated by governor approval and account verification.';
    displayName: 'Log Rental Record';
    modifiedEntities: {
      RentalRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: logRentalRecord.ParamsDefinition;
    rid: 'ri.action.log-rental-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-rental-record';

    signatures: logRentalRecord.Signatures;
  };
  apiName: 'logRentalRecord';
  type: 'action';
  unsanitizedApiName: 'log-rental-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const logRentalRecord: logRentalRecord = {
  apiName: 'logRentalRecord',
  type: 'action',
  unsanitizedApiName: 'log-rental-record',
  osdkMetadata: $osdkMetadata,
};
