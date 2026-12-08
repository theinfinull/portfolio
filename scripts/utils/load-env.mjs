/**
 * loads environment variables from a .env file using node's built-in
 * process.loadEnvFile (stable since node 20.12.0), so the dotenv dependency
 * is no longer required.
 *
 * a missing file is ignored, matching dotenv.config's default behaviour,
 * so scripts can still run with variables supplied by the shell or by ci.
 */
export function loadEnv(path = '.env') {
  try {
    process.loadEnvFile(path)
  } catch (error) {
    if (error.code !== 'ENOENT') throw error
  }
}
