import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace openInvestigationCase {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    caseId: {
      displayName: 'CaseId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    charterGatePassed: {
      displayName: 'CharterGatePassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
      nullable: true;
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
    mandateTitle: {
      displayName: 'MandateTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    openedAt: {
      displayName: 'OpenedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    priority: {
      displayName: 'Priority';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    status: {
      displayName: 'Status';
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
  };

  /**
   * Open a new case mandate and validate charter gates before activation.
   */
  export interface Params {
    readonly caseId: ActionParam.PrimitiveType<'string'>;

    readonly charterGatePassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly mandateTitle: ActionParam.PrimitiveType<'string'>;

    readonly openedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly priority?: ActionParam.PrimitiveType<'integer'> | null;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Open a new case mandate and validate charter gates before activation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: openInvestigationCase.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<openInvestigationCase.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Open a new case mandate and validate charter gates before activation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} caseId
 * @param {ActionParam.PrimitiveType<"boolean">} [charterGatePassed]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} mandateTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} openedAt
 * @param {ActionParam.PrimitiveType<"integer">} [priority]
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface openInvestigationCase extends ActionDefinition<openInvestigationCase.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'openInvestigationCase';
    description: 'Open a new case mandate and validate charter gates before activation.';
    displayName: 'Open Investigation Case';
    modifiedEntities: {
      InvestigationCase: {
        created: true;
        modified: false;
      };
    };
    parameters: openInvestigationCase.ParamsDefinition;
    rid: 'ri.action.open-investigation-case';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'open-investigation-case';

    signatures: openInvestigationCase.Signatures;
  };
  apiName: 'openInvestigationCase';
  type: 'action';
  unsanitizedApiName: 'open-investigation-case';
  osdkMetadata: typeof $osdkMetadata;
}

export const openInvestigationCase: openInvestigationCase = {
  apiName: 'openInvestigationCase',
  type: 'action',
  unsanitizedApiName: 'open-investigation-case',
  osdkMetadata: $osdkMetadata,
};
