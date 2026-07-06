function parseAuditDetails(value) {
  if (value == null) return null;
  try {
    return JSON.parse(value);
  } catch {
    return null;
  }
}

export { parseAuditDetails as p };
//# sourceMappingURL=json.mjs.map
