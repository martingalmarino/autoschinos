'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import type { ChargeTimeChoice } from '@/lib/charge-time-catalog';
import {
  chargeTime,
  formatChargeTime,
  formatKw,
  formatKwh,
} from '@/lib/charge-time';
import { displayName } from '@/lib/display-name';

type ChargerKind = 'domestico' | 'wallbox' | 'dc';

const CHARGER_LABEL: Record<ChargerKind, string> = {
  domestico: 'AC doméstico',
  wallbox: 'Wallbox AC',
  dc: 'DC rápido',
};

function kindsFor(model: ChargeTimeChoice): ChargerKind[] {
  const kinds: ChargerKind[] = [];
  if (model.acKw) kinds.push('domestico', 'wallbox');
  if (model.dcKw) kinds.push('dc');
  return kinds;
}

function carPower(model: ChargeTimeChoice, kind: ChargerKind): number {
  return kind === 'dc' ? model.dcKw ?? 0 : model.acKw ?? 0;
}

function defaultChargerPower(model: ChargeTimeChoice, kind: ChargerKind): number {
  if (kind === 'domestico') return Math.min(2.2, model.acKw ?? 2.2);
  return carPower(model, kind);
}

export default function ChargeTimeCalculator({ models }: { models: ChargeTimeChoice[] }) {
  const initial = models.find((model) => model.id === 'ora-3-2025') ?? models[0];
  const [modelId, setModelId] = useState(initial?.id ?? '');
  const model = models.find((item) => item.id === modelId) ?? initial;
  const [kind, setKind] = useState<ChargerKind>('wallbox');
  const [chargerKw, setChargerKw] = useState(initial ? defaultChargerPower(initial, 'wallbox') : 11);
  const [startPct, setStartPct] = useState(20);
  const [endPct, setEndPct] = useState(80);

  const brands = [...new Set(models.map((item) => item.brand))].sort((a, b) => a.localeCompare(b, 'es'));
  const [brand, setBrand] = useState(model?.brand ?? brands[0] ?? '');
  const modelsOfBrand = models.filter((item) => item.brand === brand);
  const available = model ? kindsFor(model) : [];
  const activeKind = available.includes(kind) ? kind : available[0] ?? 'wallbox';

  const result = useMemo(() => {
    if (!model) return null;
    const power = carPower(model, activeKind);
    if (!power) return null;
    return chargeTime({
      batteryKwh: model.batteryKwh,
      carPowerKw: power,
      chargerPowerKw: chargerKw,
      startPct,
      endPct,
    });
  }, [model, activeKind, chargerKw, startPct, endPct]);

  const comparisons = useMemo(() => {
    if (!model) return [];
    return kindsFor(model).flatMap((item) => {
      const power = carPower(model, item);
      const calculated = chargeTime({
        batteryKwh: model.batteryKwh,
        carPowerKw: power,
        chargerPowerKw: defaultChargerPower(model, item),
        startPct,
        endPct,
      });
      if (!calculated) return [];
      return [{ kind: item, minutes: calculated.minutes, label: formatChargeTime(calculated.minutes) }];
    });
  }, [model, startPct, endPct]);

  if (!model) {
    return <p className="text-center text-gray-600 py-12">No hay modelos con datos de carga para calcular.</p>;
  }

  const maxMinutes = Math.max(...comparisons.map((item) => item.minutes), 1);

  function chooseModel(next: ChargeTimeChoice) {
    setModelId(next.id);
    setBrand(next.brand);
    const nextKinds = kindsFor(next);
    const nextKind = nextKinds.includes(kind) ? kind : nextKinds[0] ?? 'wallbox';
    setKind(nextKind);
    setChargerKw(defaultChargerPower(next, nextKind));
  }

  return (
    <div className="space-y-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6 min-w-0 space-y-4">
          <h2 className="text-xl font-bold text-gray-900">Modelo</h2>
          <Field label="Marca">
            <select
              className="input"
              value={brand}
              onChange={(event) => {
                const nextBrand = event.target.value;
                setBrand(nextBrand);
                const first = models.find((item) => item.brand === nextBrand);
                if (first) chooseModel(first);
              }}
            >
              {brands.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Modelo">
            <select
              className="input"
              value={model.id}
              onChange={(event) => {
                const next = models.find((item) => item.id === event.target.value);
                if (next) chooseModel(next);
              }}
            >
              {modelsOfBrand.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </Field>
          <div className="flex gap-4 items-center pt-2 border-t border-gray-100">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={model.image}
              alt={model.imageAlt}
              className="w-24 h-16 object-cover rounded-lg bg-gray-100"
            />
            <div className="text-sm">
              <p className="font-semibold text-gray-900">{displayName(model.brand, model.name)}</p>
              <p className="text-gray-600">Batería {formatKwh(model.batteryKwh)}</p>
              <p className="text-gray-600">
                {model.acKw ? `AC ${formatKw(model.acKw)}` : null}
                {model.acKw && model.dcKw ? ' · ' : null}
                {model.dcKw ? `DC ${formatKw(model.dcKw)}` : null}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6 min-w-0 space-y-4">
          <h2 className="text-xl font-bold text-gray-900">Cargador y batería</h2>
          <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-3">
            {available.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={activeKind === item}
                onClick={() => {
                  setKind(item);
                  setChargerKw(defaultChargerPower(model, item));
                }}
                className={`whitespace-nowrap px-4 min-h-11 rounded-full text-sm font-medium border transition-colors ${
                  activeKind === item
                    ? 'bg-gray-900 text-white border-gray-900'
                    : 'bg-white text-gray-700 border-gray-200 hover:border-primary-300'
                }`}
              >
                {CHARGER_LABEL[item]}
              </button>
            ))}
          </div>
          <NumberField
            label="Potencia del cargador (kW)"
            value={chargerKw}
            min={1}
            max={350}
            step={0.1}
            onChange={setChargerKw}
            hint={`El auto admite hasta ${formatKw(carPower(model, activeKind))} en este tipo de carga.`}
          />
          <NumberField
            label="Carga inicial (%)"
            value={startPct}
            min={0}
            max={99}
            step={1}
            onChange={setStartPct}
          />
          <NumberField
            label="Carga final (%)"
            value={endPct}
            min={1}
            max={100}
            step={1}
            onChange={setEndPct}
          />
        </div>
      </div>

      <div aria-live="polite" className="rounded-xl p-5 sm:p-8 text-white border-l-4 bg-gray-900 border-emerald-400">
        <p className="text-sm uppercase tracking-wide opacity-90 mb-2">Tiempo estimado</p>
        <p className="text-3xl md:text-5xl font-bold mb-2 tabular-nums break-words">
          {result ? formatChargeTime(result.minutes) : 'Revisá los datos'}
        </p>
        {result ? (
          <p className="text-lg opacity-95 mb-6">
            {formatKwh(result.recoveredKwh)} recuperados · {formatKwh(result.gridKwh)} desde la red ·{' '}
            {formatKw(result.effectivePowerKw)} efectivos
          </p>
        ) : (
          <p className="text-lg opacity-95 mb-6">La carga final tiene que ser mayor que la inicial, y la potencia mayor que cero.</p>
        )}
        <p className="text-sm opacity-90">
          {displayName(model.brand, model.name)} · {CHARGER_LABEL[activeKind]} · {startPct} % a {endPct} %
        </p>
      </div>

      {comparisons.length > 0 ? (
        <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6 min-w-0">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Mismo tramo, otros cargadores</h3>
          <div className="space-y-3">
            {comparisons.map((item) => (
              <div key={item.kind}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">{CHARGER_LABEL[item.kind]}</span>
                  <span className="font-semibold text-gray-900">{item.label}</span>
                </div>
                <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full bg-emerald-500"
                    style={{ width: `${Math.min(100, (item.minutes / maxMinutes) * 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      <details className="bg-gray-50 rounded-xl border border-gray-200 p-5 text-sm text-gray-700">
        <summary className="font-semibold cursor-pointer text-gray-900">¿Cómo se calcula?</summary>
        <div className="mt-3 space-y-2 leading-relaxed">
          <p>
            La potencia efectiva es la menor entre la del auto y la del cargador. La energía recuperada se divide por
            0,9. Por debajo del 20 % se usa el 75 % de esa potencia y por encima del 80 %, el 50 %.
          </p>
          <p>El detalle de la fórmula y de las fuentes está más abajo, en la metodología.</p>
        </div>
      </details>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link href={model.href} className="btn-primary text-center">
          Ver ficha {model.name}
        </Link>
        <Link href="/blog/autos-chinos-electricos-argentina" className="btn-secondary text-center">
          Comparar modelos eléctricos
        </Link>
        <Link href="/calculadora-ahorro" className="btn-secondary text-center">
          Calculadora de ahorro
        </Link>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-sm font-medium text-gray-700 mb-1.5">{label}</span>
      {children}
    </label>
  );
}

function NumberField({
  label,
  value,
  onChange,
  min,
  max,
  step,
  hint,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step: number;
  hint?: string;
}) {
  return (
    <Field label={label}>
      <input
        type="number"
        className="input"
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={(event) => onChange(Number(event.target.value) || 0)}
      />
      {hint ? <p className="text-xs text-gray-500 mt-1">{hint}</p> : null}
    </Field>
  );
}
