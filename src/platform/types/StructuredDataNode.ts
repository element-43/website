/**
 * One node in the JSON-LD graph. Deliberately loose: Schema.org's vocabulary is far larger than the handful
 * of properties this site uses, and typing a subset would only invite someone to fight the type rather than
 * describe the thing accurately.
 */
type StructuredDataNode = Record<string, unknown>;

export default StructuredDataNode;
