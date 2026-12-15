import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyRentalAccount {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    accountCode: {
      displayName: 'AccountCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    activeRentalCount: {
      displayName: 'ActiveRentalCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
      nullable: false;
      type: 'boolean';
    };
    patronName: {
      displayName: 'PatronName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registeredAt: {
      displayName: 'RegisteredAt';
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
   * Marks a rental account as verified in the store system, satisfying the governor's account-verified hard check.
   */
  export interface Params {
    readonly accountCode: ActionParam.PrimitiveType<'string'>;

    readonly activeRentalCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly patronName: ActionParam.PrimitiveType<'string'>;

    readonly registeredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a rental account as verified in the store system, satisfying the governor's account-verified hard check.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyRentalAccount.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyRentalAccount.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a rental account as verified in the store system, satisfying the governor's account-verified hard check.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} accountCode
 * @param {ActionParam.PrimitiveType<"integer">} [activeRentalCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isVerified
 * @param {ActionParam.PrimitiveType<"string">} patronName
 * @param {ActionParam.PrimitiveType<"timestamp">} [registeredAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyRentalAccount extends ActionDefinition<verifyRentalAccount.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyRentalAccount';
    description: "Marks a rental account as verified in the store system, satisfying the governor's account-verified hard check.";
    displayName: 'Verify Rental Account';
    modifiedEntities: {
      RentalAccount: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyRentalAccount.ParamsDefinition;
    rid: 'ri.action.verify-rental-account';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-rental-account';

    signatures: verifyRentalAccount.Signatures;
  };
  apiName: 'verifyRentalAccount';
  type: 'action';
  unsanitizedApiName: 'verify-rental-account';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyRentalAccount: verifyRentalAccount = {
  apiName: 'verifyRentalAccount',
  type: 'action',
  unsanitizedApiName: 'verify-rental-account',
  osdkMetadata: $osdkMetadata,
};
