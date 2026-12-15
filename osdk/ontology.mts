import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-7722 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objRentalRecord = defineObject({
  apiName: "RentalRecord",
  displayName: "Rental Record",
  pluralDisplayName: "Rental Records",
  description: "A logged rental transaction for a video tape or disk, tracking checkout and return lifecycle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    rentalCode: str(),
    mediaTitle: str(),
    rentalDate: ts(),
    returnDate: ts(),
    rentalFee: dbl(),
    isReturned: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInventoryItem = defineObject({
  apiName: "InventoryItem",
  displayName: "Inventory Item",
  pluralDisplayName: "Inventory Items",
  description: "A video tape or disk held in store inventory, with stock status and content rating.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    catalogCode: str(),
    mediaTitle: str(),
    contentRating: str(),
    stockCount: int(),
    isVerified: bool(),
    lastRestockedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyOrder = defineObject({
  apiName: "SupplyOrder",
  displayName: "Supply Order",
  pluralDisplayName: "Supply Orders",
  description: "A coordinated supply order for restocking video tape or disk inventory.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderCode: str(),
    supplierName: str(),
    orderedQuantity: int(),
    orderDate: ts(),
    expectedDeliveryDate: ts(),
    isFulfilled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRentalAccount = defineObject({
  apiName: "RentalAccount",
  displayName: "Rental Account",
  pluralDisplayName: "Rental Accounts",
  description: "A registered rental account for a patron, used to track rental history and eligibility.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    accountCode: str(),
    patronName: str(),
    isVerified: bool(),
    registeredAt: ts(),
    activeRentalCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorProposal = defineObject({
  apiName: "GovernorProposal",
  displayName: "Governor Proposal",
  pluralDisplayName: "Governor Proposals",
  description: "A proposal submitted to the video-rental governor for oversight, following the propose-advise-govern-decide pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proposalCode: str(),
    operationType: str(),
    submittedAt: ts(),
    governorDecision: str(),
    isApproved: bool(),
    advisorNotes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCustomerConcern = defineObject({
  apiName: "CustomerConcern",
  displayName: "Customer Concern",
  pluralDisplayName: "Customer Concerns",
  description: "A flagged customer concern related to rental operations, such as damage liability or content access issues.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    concernCode: str(),
    concernType: str(),
    reportedAt: ts(),
    isResolved: bool(),
    severityLevel: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAccountHasRentalRecords = defineLink({
  apiName: "accountHasRentalRecords",
  one: {
    object: objRentalAccount,
    metadata: {
      apiName: "rentalRecords",
      displayName: "rentalRecords",
      pluralDisplayName: "rentalRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRentalRecord,
    metadata: {
      apiName: "account",
      displayName: "account",
      pluralDisplayName: "account",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkInventoryItemHasSupplyOrders = defineLink({
  apiName: "inventoryItemHasSupplyOrders",
  one: {
    object: objInventoryItem,
    metadata: {
      apiName: "supplyOrders",
      displayName: "supplyOrders",
      pluralDisplayName: "supplyOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyOrder,
    metadata: {
      apiName: "inventoryItem",
      displayName: "inventoryItem",
      pluralDisplayName: "inventoryItem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorProposalTargetsRecord = defineLink({
  apiName: "governorProposalTargetsRecord",
  one: {
    object: objGovernorProposal,
    metadata: {
      apiName: "targetRecords",
      displayName: "targetRecords",
      pluralDisplayName: "targetRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRentalRecord,
    metadata: {
      apiName: "proposal",
      displayName: "proposal",
      pluralDisplayName: "proposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCustomerConcernLinkedToAccount = defineLink({
  apiName: "customerConcernLinkedToAccount",
  one: {
    object: objCustomerConcern,
    metadata: {
      apiName: "linkedAccounts",
      displayName: "linkedAccounts",
      pluralDisplayName: "linkedAccounts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRentalAccount,
    metadata: {
      apiName: "concern",
      displayName: "concern",
      pluralDisplayName: "concern",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkInventoryItemHasRentalRecords = defineLink({
  apiName: "inventoryItemHasRentalRecords",
  one: {
    object: objInventoryItem,
    metadata: {
      apiName: "rentalRecords",
      displayName: "rentalRecords",
      pluralDisplayName: "rentalRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRentalRecord,
    metadata: {
      apiName: "inventoryItem",
      displayName: "inventoryItem",
      pluralDisplayName: "inventoryItem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionLogRentalRecord = defineCreateObjectAction({
  objectType: objRentalRecord,
  apiName: "log-rental-record",
  displayName: "Log Rental Record",
  description: "Creates a new rental record for a video tape or disk, gated by governor approval and account verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    rentalCode: reqStr(),
    mediaTitle: reqStr(),
    rentalDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleRestockingOperation = defineCreateObjectAction({
  objectType: objInventoryItem,
  apiName: "schedule-restocking-operation",
  displayName: "Schedule Restocking Operation",
  description: "Schedules a restocking operation for an inventory item, updating stock count and last-restocked timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    catalogCode: reqStr(),
    mediaTitle: reqStr(),
    contentRating: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagCustomerConcern = defineCreateObjectAction({
  objectType: objCustomerConcern,
  apiName: "flag-customer-concern",
  displayName: "Flag Customer Concern",
  description: "Flags a new customer concern for review, linking it to the relevant rental account.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    concernCode: reqStr(),
    concernType: reqStr(),
    reportedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCoordinateSupplyOrder = defineCreateObjectAction({
  objectType: objSupplyOrder,
  apiName: "coordinate-supply-order",
  displayName: "Coordinate Supply Order",
  description: "Creates or updates a supply order for restocking inventory, coordinated through the governor pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderCode: reqStr(),
    supplierName: reqStr(),
    orderedQuantity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyRentalAccount = defineCreateObjectAction({
  objectType: objRentalAccount,
  apiName: "verify-rental-account",
  displayName: "Verify Rental Account",
  description: "Marks a rental account as verified in the store system, satisfying the governor's account-verified hard check.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    accountCode: reqStr(),
    patronName: reqStr(),
    isVerified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateGovernorProposal = defineCreateObjectAction({
  objectType: objGovernorProposal,
  apiName: "escalate-governor-proposal",
  displayName: "Escalate Governor Proposal",
  description: "Escalates a governor proposal that has been held, routing it for manual review by store management.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposalCode: reqStr(),
    operationType: reqStr(),
    submittedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
