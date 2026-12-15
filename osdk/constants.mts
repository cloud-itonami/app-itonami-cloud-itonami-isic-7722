export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-7722" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-772-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.videorentalops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic7722" as const;
export const ONTOLOGY_DISPLAY_NAME = "Video Rental Store Back-Office Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.4 class 7722 video/disk rental store back-office coordination, covering rental records, inventory, supply orders, and governor-gated proposal workflows." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/video-rental-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RentalRecord": "entityId",
  "InventoryItem": "entityId",
  "SupplyOrder": "entityId",
  "RentalAccount": "entityId",
  "GovernorProposal": "entityId",
  "CustomerConcern": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-rental-record": {
    "objectType": "RentalRecord",
    "primaryKey": "entityId"
  },
  "schedule-restocking-operation": {
    "objectType": "InventoryItem",
    "primaryKey": "entityId"
  },
  "flag-customer-concern": {
    "objectType": "CustomerConcern",
    "primaryKey": "entityId"
  },
  "coordinate-supply-order": {
    "objectType": "SupplyOrder",
    "primaryKey": "entityId"
  },
  "verify-rental-account": {
    "objectType": "RentalAccount",
    "primaryKey": "entityId"
  },
  "escalate-governor-proposal": {
    "objectType": "GovernorProposal",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
