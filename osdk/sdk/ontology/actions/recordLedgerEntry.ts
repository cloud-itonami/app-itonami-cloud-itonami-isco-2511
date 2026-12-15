import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordLedgerEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actorId: {
      displayName: 'ActorId';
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
    isImmutable: {
      displayName: 'IsImmutable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    phase: {
      displayName: 'Phase';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recordedAt: {
      displayName: 'RecordedAt';
      multiplicity: false;
      nullable: false;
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
   * Appends an immutable audit entry to the governance ledger for a state transition.
   */
  export interface Params {
    readonly actorId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isImmutable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly phase: ActionParam.PrimitiveType<'string'>;

    readonly recordedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Appends an immutable audit entry to the governance ledger for a state transition.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordLedgerEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordLedgerEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Appends an immutable audit entry to the governance ledger for a state transition.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actorId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isImmutable]
 * @param {ActionParam.PrimitiveType<"string">} phase
 * @param {ActionParam.PrimitiveType<"timestamp">} recordedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordLedgerEntry extends ActionDefinition<recordLedgerEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordLedgerEntry';
    description: 'Appends an immutable audit entry to the governance ledger for a state transition.';
    displayName: 'Record Ledger Entry';
    modifiedEntities: {
      LedgerEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: recordLedgerEntry.ParamsDefinition;
    rid: 'ri.action.record-ledger-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-ledger-entry';

    signatures: recordLedgerEntry.Signatures;
  };
  apiName: 'recordLedgerEntry';
  type: 'action';
  unsanitizedApiName: 'record-ledger-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordLedgerEntry: recordLedgerEntry = {
  apiName: 'recordLedgerEntry',
  type: 'action',
  unsanitizedApiName: 'record-ledger-entry',
  osdkMetadata: $osdkMetadata,
};
