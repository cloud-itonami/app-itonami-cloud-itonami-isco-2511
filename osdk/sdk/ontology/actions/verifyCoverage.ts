import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyCoverage {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    confidence: {
      displayName: 'Confidence';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    coverageStatus: {
      displayName: 'CoverageStatus';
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
    isDeterministic: {
      displayName: 'IsDeterministic';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    verifiedAt: {
      displayName: 'VerifiedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
  };

  /**
   * Runs deterministic coverage totality check on a requirement-component mapping.
   */
  export interface Params {
    readonly confidence: ActionParam.PrimitiveType<'double'>;

    readonly coverageStatus: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDeterministic?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verifiedAt: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs deterministic coverage totality check on a requirement-component mapping.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyCoverage.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyCoverage.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs deterministic coverage totality check on a requirement-component mapping.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} confidence
 * @param {ActionParam.PrimitiveType<"string">} coverageStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDeterministic]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} verifiedAt
 */
export interface verifyCoverage extends ActionDefinition<verifyCoverage.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyCoverage';
    description: 'Runs deterministic coverage totality check on a requirement-component mapping.';
    displayName: 'Verify Coverage';
    modifiedEntities: {
      CoverageRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyCoverage.ParamsDefinition;
    rid: 'ri.action.verify-coverage';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-coverage';

    signatures: verifyCoverage.Signatures;
  };
  apiName: 'verifyCoverage';
  type: 'action';
  unsanitizedApiName: 'verify-coverage';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyCoverage: verifyCoverage = {
  apiName: 'verifyCoverage',
  type: 'action',
  unsanitizedApiName: 'verify-coverage',
  osdkMetadata: $osdkMetadata,
};
