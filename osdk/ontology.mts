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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-2511 under ADR-2608130100 and ADR-0093.",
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

export const objRequirement = defineObject({
  apiName: "Requirement",
  displayName: "Requirement",
  pluralDisplayName: "Requirements",
  description: "A registered functional or non-functional requirement that must be covered by at least one component.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    title: str(),
    description: str(),
    priority: int(),
    registeredAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComponent = defineObject({
  apiName: "Component",
  displayName: "Component",
  pluralDisplayName: "Components",
  description: "A registered software or system component that can satisfy requirements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    name: str(),
    version: str(),
    coverageRatio: dbl(),
    registeredAt: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoverageRecord = defineObject({
  apiName: "CoverageRecord",
  displayName: "Coverage Record",
  pluralDisplayName: "Coverage Records",
  description: "A mapping between a requirement and a component, enforcing totality of coverage.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    coverageStatus: str(),
    confidence: dbl(),
    verifiedAt: ts(),
    isDeterministic: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAdvisoryOpinion = defineObject({
  apiName: "AdvisoryOpinion",
  displayName: "Advisory Opinion",
  pluralDisplayName: "Advisory Opinions",
  description: "An advisory reasoning artifact produced by the systems analysis advisor during the intake-advise phase.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    recommendation: str(),
    riskScore: dbl(),
    producedAt: ts(),
    requiresApproval: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceDecision = defineObject({
  apiName: "GovernanceDecision",
  displayName: "Governance Decision",
  pluralDisplayName: "Governance Decisions",
  description: "A decision record produced by the systems analysis governor, either committing or holding an advisory opinion.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decision: str(),
    rationale: str(),
    decidedAt: ts(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLedgerEntry = defineObject({
  apiName: "LedgerEntry",
  displayName: "Ledger Entry",
  pluralDisplayName: "Ledger Entrys",
  description: "An immutable audit ledger entry recording a state transition in the governance pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phase: str(),
    actorId: str(),
    recordedAt: ts(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRequirementCoverage = defineLink({
  apiName: "requirementCoverage",
  one: {
    object: objRequirement,
    metadata: {
      apiName: "coverageRecords",
      displayName: "coverageRecords",
      pluralDisplayName: "coverageRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCoverageRecord,
    metadata: {
      apiName: "requirement",
      displayName: "requirement",
      pluralDisplayName: "requirement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkComponentSatisfies = defineLink({
  apiName: "componentSatisfies",
  one: {
    object: objComponent,
    metadata: {
      apiName: "coverageRecords",
      displayName: "coverageRecords",
      pluralDisplayName: "coverageRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCoverageRecord,
    metadata: {
      apiName: "component",
      displayName: "component",
      pluralDisplayName: "component",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAdvisoryToDecision = defineLink({
  apiName: "advisoryToDecision",
  one: {
    object: objAdvisoryOpinion,
    metadata: {
      apiName: "governanceDecisions",
      displayName: "governanceDecisions",
      pluralDisplayName: "governanceDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "advisoryOpinion",
      displayName: "advisoryOpinion",
      pluralDisplayName: "advisoryOpinion",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDecisionLedger = defineLink({
  apiName: "decisionLedger",
  one: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLedgerEntry,
    metadata: {
      apiName: "governanceDecision",
      displayName: "governanceDecision",
      pluralDisplayName: "governanceDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRequirementAdvisory = defineLink({
  apiName: "requirementAdvisory",
  one: {
    object: objRequirement,
    metadata: {
      apiName: "advisoryOpinions",
      displayName: "advisoryOpinions",
      pluralDisplayName: "advisoryOpinions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAdvisoryOpinion,
    metadata: {
      apiName: "requirement",
      displayName: "requirement",
      pluralDisplayName: "requirement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterRequirement = defineCreateObjectAction({
  objectType: objRequirement,
  apiName: "register-requirement",
  displayName: "Register Requirement",
  description: "Registers a new requirement into the coverage system, triggering totality validation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    title: reqStr(),
    description: reqStr(),
    priority: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyCoverage = defineCreateObjectAction({
  objectType: objCoverageRecord,
  apiName: "verify-coverage",
  displayName: "Verify Coverage",
  description: "Runs deterministic coverage totality check on a requirement-component mapping.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    coverageStatus: reqStr(),
    confidence: reqDbl(),
    verifiedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProduceAdvisory = defineCreateObjectAction({
  objectType: objAdvisoryOpinion,
  apiName: "produce-advisory",
  displayName: "Produce Advisory Opinion",
  description: "Generates an advisory opinion for a requirement based on current coverage state.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    recommendation: reqStr(),
    riskScore: reqDbl(),
    producedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGovernDecision = defineCreateObjectAction({
  objectType: objGovernanceDecision,
  apiName: "govern-decision",
  displayName: "Govern Decision",
  description: "Evaluates an advisory opinion and produces a commit or hold governance decision.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decision: reqStr(),
    rationale: reqStr(),
    decidedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordLedgerEntry = defineCreateObjectAction({
  objectType: objLedgerEntry,
  apiName: "record-ledger-entry",
  displayName: "Record Ledger Entry",
  description: "Appends an immutable audit entry to the governance ledger for a state transition.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phase: reqStr(),
    actorId: reqStr(),
    recordedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
