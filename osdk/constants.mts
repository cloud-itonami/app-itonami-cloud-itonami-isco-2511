export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-2511" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-251-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.systemsanalysisisco2511" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco2511" as const;
export const ONTOLOGY_DISPLAY_NAME = "Systems Analysis Governance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ISCO-08 2511 Systems Analysts covering requirement coverage, advisory reasoning, and ledger-backed decision governance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/systems-analysis-isco-2511-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "Requirement": "entityId",
  "Component": "entityId",
  "CoverageRecord": "entityId",
  "AdvisoryOpinion": "entityId",
  "GovernanceDecision": "entityId",
  "LedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-requirement": {
    "objectType": "Requirement",
    "primaryKey": "entityId"
  },
  "verify-coverage": {
    "objectType": "CoverageRecord",
    "primaryKey": "entityId"
  },
  "produce-advisory": {
    "objectType": "AdvisoryOpinion",
    "primaryKey": "entityId"
  },
  "govern-decision": {
    "objectType": "GovernanceDecision",
    "primaryKey": "entityId"
  },
  "record-ledger-entry": {
    "objectType": "LedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
