// node:sqlite sets errcode to SQLite's extended result code. Its low byte is
// the documented primary code. Never serialize an exception or its message.
const sqliteCauses = new Map([
  [5, 'storage_busy'],
  [6, 'storage_busy'],
  [8, 'storage_io'],
  [10, 'storage_io'],
  [11, 'storage_io'],
  [13, 'storage_full'],
  [14, 'storage_io'],
  [19, 'storage_constraint'],
]);
const systemCauses = new Map([
  ['ENOSPC', 'storage_full'],
  ['EDQUOT', 'storage_full'],
  ['EBUSY', 'storage_busy'],
  ['EROFS', 'storage_io'],
  ['EIO', 'storage_io'],
]);

function categoryOf(stage, error) {
  if (stage === 'password_hash') return 'password_hash';
  if (stage !== 'storage_read' && stage !== 'storage_write') return 'internal';
  if (error?.code === 'ERR_SQLITE_ERROR' && Number.isInteger(error.errcode)) {
    return sqliteCauses.get(error.errcode & 255) || stage;
  }
  return systemCauses.get(error?.code) || stage;
}

export function registrationDiagnostic(stage, error) {
  const record = {
    operation: 'auth.register',
    status: 500,
    timestamp: new Date().toISOString(),
    category: categoryOf(stage, error),
  };
  return 'AIFI_DIAGNOSTIC ' + JSON.stringify(record);
}
