import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { InvestigationCase } from './InvestigationCase.js';
import type { TraceReport } from './TraceReport.js';
import type { SilenTadoriReview } from './SilenTadoriReview.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace AttributionFinding {
  export type PropertyKeys =
    | 'caseId'
    | 'confidence'
    | 'createdAt'
    | 'determinedAt'
    | 'egressPermitted'
    | 'evidenceHash'
    | 'executionMode'
    | 'findingId'
    | 'governanceStatus'
    | 'method'
    | 'reviewId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly case: $SingleLinkAccessor<InvestigationCase>;
    readonly review: $SingleLinkAccessor<SilenTadoriReview>;
    readonly traceReports: TraceReport.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CaseId'
     */
    readonly caseId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Confidence'
     */
    readonly confidence: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DeterminedAt'
     */
    readonly determinedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EvidenceHash'
     */
    readonly evidenceHash: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FindingId'
     */
    readonly findingId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Method'
     */
    readonly method: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReviewId'
     */
    readonly reviewId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<AttributionFinding, AttributionFinding.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AttributionFinding.Props = keyof AttributionFinding.Props,
  > = $Osdk.Instance<AttributionFinding, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AttributionFinding.Props = keyof AttributionFinding.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AttributionFinding extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'AttributionFinding';
  primaryKeyApiName: 'findingId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: AttributionFinding.ObjectSet;
    props: AttributionFinding.Props;
    linksType: AttributionFinding.Links;
    strictProps: AttributionFinding.StrictProps;
    requiredProps: 'findingId';
    apiName: 'AttributionFinding';
    description: 'An attribution result linking a threat actor to a specific action or infrastructure.';
    displayName: 'Attribution Finding';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      case: $ObjectMetadata.Link<InvestigationCase, false>;
      review: $ObjectMetadata.Link<SilenTadoriReview, false>;
      traceReports: $ObjectMetadata.Link<TraceReport, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'findingId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CaseId'
       */
      caseId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Confidence'
       */
      confidence: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeterminedAt'
       */
      determinedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EvidenceHash'
       */
      evidenceHash: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FindingId'
       */
      findingId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Method'
       */
      method: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReviewId'
       */
      reviewId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.AttributionFinding';
    status: 'ACTIVE';
    titleProperty: 'findingId';
    type: 'object';
    visibility: undefined;
  };
}

export const AttributionFinding = {
  type: 'object',
  apiName: 'AttributionFinding',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'findingId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.AttributionFinding',
  },
} satisfies AttributionFinding & { internalDoNotUseMetadata: { rid: string } } as AttributionFinding;
