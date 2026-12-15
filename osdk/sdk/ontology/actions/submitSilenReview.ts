import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitSilenReview {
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
    notes: {
      displayName: 'Notes';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    reviewedAt: {
      displayName: 'ReviewedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    reviewerId: {
      displayName: 'ReviewerId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reviewId: {
      displayName: 'ReviewId';
      multiplicity: false;
      nullable: false;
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
    verdict: {
      displayName: 'Verdict';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Submit a quality review verdict on an attribution finding.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly notes?: ActionParam.PrimitiveType<'string'> | null;

    readonly reviewedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly reviewerId: ActionParam.PrimitiveType<'string'>;

    readonly reviewId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verdict: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submit a quality review verdict on an attribution finding.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitSilenReview.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitSilenReview.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submit a quality review verdict on an attribution finding.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [notes]
 * @param {ActionParam.PrimitiveType<"timestamp">} reviewedAt
 * @param {ActionParam.PrimitiveType<"string">} reviewerId
 * @param {ActionParam.PrimitiveType<"string">} reviewId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} verdict
 */
export interface submitSilenReview extends ActionDefinition<submitSilenReview.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitSilenReview';
    description: 'Submit a quality review verdict on an attribution finding.';
    displayName: 'Submit Silen Review';
    modifiedEntities: {
      SilenTadoriReview: {
        created: true;
        modified: false;
      };
    };
    parameters: submitSilenReview.ParamsDefinition;
    rid: 'ri.action.submit-silen-review';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-silen-review';

    signatures: submitSilenReview.Signatures;
  };
  apiName: 'submitSilenReview';
  type: 'action';
  unsanitizedApiName: 'submit-silen-review';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitSilenReview: submitSilenReview = {
  apiName: 'submitSilenReview',
  type: 'action',
  unsanitizedApiName: 'submit-silen-review',
  osdkMetadata: $osdkMetadata,
};
