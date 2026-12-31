export type HealthStatus = "ok" | "error";

export function getHealthStatus(databaseConnected: boolean): HealthStatus {
  return databaseConnected ? "ok" : "error";
}
