import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordAttributionFinding {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    caseId: {
      displayName: 'CaseId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    confidence: {
      displayName: 'Confidence';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    determinedAt: {
      displayName: 'DeterminedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    evidenceHash: {
      displayName: 'EvidenceHash';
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
    findingId: {
      displayName: 'FindingId';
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
    method: {
      displayName: 'Method';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reviewId: {
      displayName: 'ReviewId';
      multiplicity: false;
      nullable: true;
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
   * Log an attribution result with confidence score and evidence hash.
   */
  export interface Params {
    readonly caseId?: ActionParam.PrimitiveType<'string'> | null;

    readonly confidence: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly determinedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly evidenceHash: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly findingId: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly method: ActionParam.PrimitiveType<'string'>;

    readonly reviewId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log an attribution result with confidence score and evidence hash.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordAttributionFinding.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordAttributionFinding.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log an attribution result with confidence score and evidence hash.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [caseId]
 * @param {ActionParam.PrimitiveType<"double">} confidence
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [determinedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} evidenceHash
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} findingId
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} method
 * @param {ActionParam.PrimitiveType<"string">} [reviewId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordAttributionFinding extends ActionDefinition<recordAttributionFinding.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordAttributionFinding';
    description: 'Log an attribution result with confidence score and evidence hash.';
    displayName: 'Record Attribution Finding';
    modifiedEntities: {
      AttributionFinding: {
        created: true;
        modified: false;
      };
    };
    parameters: recordAttributionFinding.ParamsDefinition;
    rid: 'ri.action.record-attribution-finding';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-attribution-finding';

    signatures: recordAttributionFinding.Signatures;
  };
  apiName: 'recordAttributionFinding';
  type: 'action';
  unsanitizedApiName: 'record-attribution-finding';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordAttributionFinding: recordAttributionFinding = {
  apiName: 'recordAttributionFinding',
  type: 'action',
  unsanitizedApiName: 'record-attribution-finding',
  osdkMetadata: $osdkMetadata,
};
