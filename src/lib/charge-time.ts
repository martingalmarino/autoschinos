/** Estimación de tiempo de carga. Los factores son supuestos, no una curva medida. */

export const CHARGE_EFFICIENCY = 0.9;
export const LOW_SOC = 20;
export const HIGH_SOC = 80;
export const LOW_SOC_FACTOR = 0.75;
export const HIGH_SOC_FACTOR = 0.5;

export interface ChargeTimeInput {
  batteryKwh: number;
  carPowerKw: number;
  chargerPowerKw: number;
  startPct: number;
  endPct: number;
}

export interface ChargeTimeResult {
  effectivePowerKw: number;
  recoveredKwh: number;
  gridKwh: number;
  minutes: number;
}

export function effectivePowerKw(carPowerKw: number, chargerPowerKw: number): number {
  return Math.min(carPowerKw, chargerPowerKw);
}

function factorAt(soc: number): number {
  if (soc < LOW_SOC) return LOW_SOC_FACTOR;
  if (soc > HIGH_SOC) return HIGH_SOC_FACTOR;
  return 1;
}

/** Minutos de carga, o null si los datos no alcanzan para la cuenta. */
export function chargeTime(input: ChargeTimeInput): ChargeTimeResult | null {
  const { batteryKwh, carPowerKw, chargerPowerKw, startPct, endPct } = input;
  if (![batteryKwh, carPowerKw, chargerPowerKw, startPct, endPct].every(Number.isFinite)) {
    return null;
  }
  if (batteryKwh <= 0 || carPowerKw <= 0 || chargerPowerKw <= 0) return null;
  if (startPct < 0 || endPct > 100 || startPct >= endPct) return null;

  const power = effectivePowerKw(carPowerKw, chargerPowerKw);
  const cuts = [startPct, LOW_SOC, HIGH_SOC, endPct]
    .filter((value, index, all) => value >= startPct && value <= endPct && all.indexOf(value) === index)
    .sort((a, b) => a - b);

  let hours = 0;
  let recoveredKwh = 0;
  for (let index = 0; index < cuts.length - 1; index += 1) {
    const from = cuts[index];
    const to = cuts[index + 1];
    if (to <= from) continue;
    const recovered = (batteryKwh * (to - from)) / 100;
    const grid = recovered / CHARGE_EFFICIENCY;
    recoveredKwh += recovered;
    hours += grid / (power * factorAt((from + to) / 2));
  }

  return {
    effectivePowerKw: power,
    recoveredKwh,
    gridKwh: recoveredKwh / CHARGE_EFFICIENCY,
    minutes: hours * 60,
  };
}

export function formatChargeTime(minutes: number): string {
  const rounded = Math.round(minutes);
  const hours = Math.floor(rounded / 60);
  const mins = rounded % 60;
  if (hours === 0) return `${mins} min`;
  if (mins === 0) return `${hours} h`;
  return `${hours} h ${mins} min`;
}

export function formatKwh(value: number): string {
  return `${value.toLocaleString('es-AR', { maximumFractionDigits: 2 })} kWh`;
}

export function formatKw(value: number): string {
  return `${value.toLocaleString('es-AR', { maximumFractionDigits: 2 })} kW`;
}
