import type { Scenario } from "@/types/scenario";

export async function getScenarios(): Promise<Scenario[]> {
  const response = await fetch(`${import.meta.env.BASE_URL}data/scenarios.json`);

  if (!response.ok) {
    throw new Error("No se pudieron obtener los escenarios");
  }

  return response.json();
}
