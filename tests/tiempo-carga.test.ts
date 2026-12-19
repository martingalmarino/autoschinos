import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { chargeTimeModels } from '../src/data/charge-time-models';
import { chargeTimeChoices } from '../src/lib/charge-time-catalog';
import {
  chargeTime,
  effectivePowerKw,
  formatChargeTime,
} from '../src/lib/charge-time';
import { getAllModels, isIndexableModel, modelPath } from '../src/lib/models';

describe('tiempo de carga', () => {
  it('reproduce el ejemplo de 7,4 kW, 60 kWh, del 20 % al 80 %', () => {
    const result = chargeTime({
      batteryKwh: 60,
      carPowerKw: 7.4,
      chargerPowerKw: 7.4,
      startPct: 20,
      endPct: 80,
    });
    assert.ok(result);
    assert.equal(result.recoveredKwh, 36);
    assert.equal(result.gridKwh, 40);
    assert.equal(formatChargeTime(result.minutes), '5 h 24 min');
  });

  it('usa la menor potencia entre el auto y el cargador', () => {
    assert.equal(effectivePowerKw(11, 7.4), 7.4);
    assert.equal(effectivePowerKw(6.6, 11), 6.6);
    const limited = chargeTime({
      batteryKwh: 60,
      carPowerKw: 11,
      chargerPowerKw: 7.4,
      startPct: 20,
      endPct: 80,
    });
    const same = chargeTime({
      batteryKwh: 60,
      carPowerKw: 7.4,
      chargerPowerKw: 22,
      startPct: 20,
      endPct: 80,
    });
    assert.ok(limited && same);
    assert.equal(limited.effectivePowerKw, 7.4);
    assert.equal(formatChargeTime(limited.minutes), formatChargeTime(same.minutes));
  });

  it('baja la potencia por debajo del 20 % y por encima del 80 %', () => {
    const low = chargeTime({
      batteryKwh: 60,
      carPowerKw: 7.4,
      chargerPowerKw: 7.4,
      startPct: 0,
      endPct: 20,
    });
    const mid = chargeTime({
      batteryKwh: 60,
      carPowerKw: 7.4,
      chargerPowerKw: 7.4,
      startPct: 20,
      endPct: 40,
    });
    const high = chargeTime({
      batteryKwh: 60,
      carPowerKw: 7.4,
      chargerPowerKw: 7.4,
      startPct: 80,
      endPct: 100,
    });
    assert.ok(low && mid && high);
    assert.ok(Math.abs(low.minutes - mid.minutes / 0.75) < 1e-9);
    assert.ok(Math.abs(high.minutes - mid.minutes / 0.5) < 1e-9);
  });

  it('reproduce el ejemplo del ORA 03 del 20 % al 80 %', () => {
    const wallbox = chargeTime({
      batteryKwh: 48,
      carPowerKw: 11,
      chargerPowerKw: 11,
      startPct: 20,
      endPct: 80,
    });
    const dc = chargeTime({
      batteryKwh: 48,
      carPowerKw: 60,
      chargerPowerKw: 60,
      startPct: 20,
      endPct: 80,
    });
    assert.ok(wallbox && dc);
    assert.equal(formatChargeTime(wallbox.minutes), '2 h 55 min');
    assert.equal(formatChargeTime(dc.minutes), '32 min');
  });

  it('solo incluye fichas indexables con batería y al menos una potencia', () => {
    const models = new Map(getAllModels().map((model) => [model.id, model]));
    assert.ok(chargeTimeModels.length >= 10);
    for (const entry of chargeTimeModels) {
      const model = models.get(entry.modelId);
      assert.ok(model, entry.id);
      assert.equal(isIndexableModel(model), true, entry.id);
      assert.ok(entry.batteryKwh > 0, entry.id);
      assert.ok(entry.acKw || entry.dcKw, entry.id);
      assert.match(entry.sourceUrl, /^https:\/\//);
      assert.doesNotMatch(entry.name, /sin confirmar/i);
    }
    const hrefs = new Set(chargeTimeChoices().map((entry) => entry.href));
    assert.equal(hrefs.has('/marcas/mg/mg-4'), false);
    assert.equal(hrefs.has('/marcas/deepal'), false);
    assert.equal(hrefs.has(modelPath(models.get('ora-3-2025')!)), true);
  });
});
