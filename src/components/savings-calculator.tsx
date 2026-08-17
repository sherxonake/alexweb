"use client";

import { useMemo, useState } from "react";

const DEFAULTS = {
  power: 50,
  hours: 16,
  days: 300,
  tariff: 8,
  savingRate: 30,
} as const;

const numberFormatter = new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 0 });

function parseNumber(value: string, fallback: number) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function clamp(value: number, min: number, max = Number.POSITIVE_INFINITY) {
  return Math.min(max, Math.max(min, value));
}

export function SavingsCalculator() {
  const [power, setPower] = useState<number>(DEFAULTS.power);
  const [hours, setHours] = useState<number>(DEFAULTS.hours);
  const [days, setDays] = useState<number>(DEFAULTS.days);
  const [tariff, setTariff] = useState<number>(DEFAULTS.tariff);
  const [savingRate, setSavingRate] = useState<number>(DEFAULTS.savingRate);

  const result = useMemo(() => {
    const safePower = clamp(power, 0);
    const safeHours = clamp(hours, 0, 24);
    const safeDays = clamp(days, 0, 366);
    const safeTariff = clamp(tariff, 0);
    const safeSavingRate = clamp(savingRate, 5, 30);
    const annualConsumption = safePower * safeHours * safeDays;
    const savedEnergy = annualConsumption * (safeSavingRate / 100);

    return {
      annualConsumption,
      savedEnergy,
      savedCost: savedEnergy * safeTariff,
    };
  }, [days, hours, power, savingRate, tariff]);

  return (
    <div className="calculator-grid">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="calculator-field">
          <span>Мощность системы, кВт</span>
          <input
            type="number"
            min="0"
            step="1"
            value={power}
            onChange={(event) => setPower(clamp(parseNumber(event.target.value, 0), 0))}
          />
        </label>
        <label className="calculator-field">
          <span>Часов работы в сутки</span>
          <input
            type="number"
            min="0"
            max="24"
            step="1"
            value={hours}
            onChange={(event) => setHours(clamp(parseNumber(event.target.value, 0), 0, 24))}
          />
        </label>
        <label className="calculator-field">
          <span>Рабочих дней в году</span>
          <input
            type="number"
            min="0"
            max="366"
            step="1"
            value={days}
            onChange={(event) => setDays(clamp(parseNumber(event.target.value, 0), 0, 366))}
          />
        </label>
        <label className="calculator-field">
          <span>Тариф, ₽/кВт·ч</span>
          <input
            type="number"
            min="0"
            step="0.1"
            value={tariff}
            onChange={(event) => setTariff(clamp(parseNumber(event.target.value, 0), 0))}
          />
        </label>
        <label className="calculator-field sm:col-span-2">
          <span>Потенциал экономии: {savingRate}%</span>
          <input
            className="calculator-range"
            type="range"
            min="5"
            max="30"
            step="1"
            value={savingRate}
            onChange={(event) => setSavingRate(clamp(parseNumber(event.target.value, DEFAULTS.savingRate), 5, 30))}
          />
        </label>
      </div>

      <div className="calculator-result" aria-live="polite">
        <p className="eyebrow text-cyan-300">Ориентировочный результат</p>
        <div>
          <strong>{numberFormatter.format(result.savedEnergy)}</strong>
          <span>кВт·ч в выбранном сценарии за год</span>
        </div>
        <div>
          <strong>{numberFormatter.format(result.savedCost)} ₽</strong>
          <span>расчётный денежный эквивалент</span>
        </div>
        <p>
          Текущее расчётное потребление: {numberFormatter.format(result.annualConsumption)} кВт·ч в год.
        </p>
      </div>
    </div>
  );
}
