import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace ingestThreatActor {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    alias: {
      displayName: 'Alias';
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
    firstSeen: {
      displayName: 'FirstSeen';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    originRegion: {
      displayName: 'OriginRegion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    postId: {
      displayName: 'PostId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    riskScore: {
      displayName: 'RiskScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Create or update a ThreatActor record from OFAC or Malak intelligence feeds.
   */
  export interface Params {
    readonly alias: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly firstSeen?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly originRegion: ActionParam.PrimitiveType<'string'>;

    readonly postId?: ActionParam.PrimitiveType<'string'> | null;

    readonly riskScore: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create or update a ThreatActor record from OFAC or Malak intelligence feeds.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: ingestThreatActor.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<ingestThreatActor.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create or update a ThreatActor record from OFAC or Malak intelligence feeds.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} alias
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [firstSeen]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} originRegion
 * @param {ActionParam.PrimitiveType<"string">} [postId]
 * @param {ActionParam.PrimitiveType<"double">} riskScore
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface ingestThreatActor extends ActionDefinition<ingestThreatActor.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ingestThreatActor';
    description: 'Create or update a ThreatActor record from OFAC or Malak intelligence feeds.';
    displayName: 'Ingest Threat Actor';
    modifiedEntities: {
      ThreatActor: {
        created: true;
        modified: false;
      };
    };
    parameters: ingestThreatActor.ParamsDefinition;
    rid: 'ri.action.ingest-threat-actor';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'ingest-threat-actor';

    signatures: ingestThreatActor.Signatures;
  };
  apiName: 'ingestThreatActor';
  type: 'action';
  unsanitizedApiName: 'ingest-threat-actor';
  osdkMetadata: typeof $osdkMetadata;
}

export const ingestThreatActor: ingestThreatActor = {
  apiName: 'ingestThreatActor',
  type: 'action',
  unsanitizedApiName: 'ingest-threat-actor',
  osdkMetadata: $osdkMetadata,
};
