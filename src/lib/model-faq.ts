import type { CarModel } from '@/lib/catalog';
import { displayName } from '@/lib/display-name';
import { isAuditCopy, publicPrices, publicSections, visibleMoney } from '@/lib/technical/editorial';
import type { ModelSheet } from '@/lib/technical/types';

export interface ModelFaq {
  question: string;
  answer: string;
}

function joinList(items: string[]): string {
  if (items.length <= 1) return items[0] ?? '';
  return `${items.slice(0, -1).join(', ')} y ${items[items.length - 1]}`;
}

function sentence(text: string): string {
  const trimmed = text.replace(/\.$/, '').trim();
  if (!trimmed) return '';
  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
}

function priceAnswer(price: ReturnType<typeof publicPrices>[number]): string {
  const parts = [`${price.version}: ${visibleMoney(price.amount)}`];
  if (price.bonificado) parts.push(`Con bonificación ${visibleMoney(price.bonificado)}`);
  if (price.note) parts.push(sentence(price.note));
  if (price.condiciones) parts.push(sentence(price.condiciones));
  return `${parts.filter(Boolean).join('. ')}.`;
}

/** Preguntas que se pueden responder con lo que la ficha ya muestra. */
export function modelFaqs(model: CarModel, sheet?: ModelSheet): ModelFaq[] {
  const name = displayName(model.brand, model.nombre);
  const faqs: ModelFaq[] = [];
  const prices = publicPrices(sheet);

  if (prices.length) {
    faqs.push({
      question: `¿Cuánto sale el ${name} en Argentina?`,
      answer: prices.map(priceAnswer).join(' '),
    });
  }

  const medidas = sheet
    ? publicSections(sheet)
        .flatMap((section) => section.hechos)
        .find((fact) => /^medidas$/i.test(fact.etiqueta))
    : undefined;
  if (medidas) {
    faqs.push({
      question: `¿Qué medidas tiene el ${name}?`,
      answer: `Las medidas publicadas del ${name} son ${medidas.valor}.`,
    });
  }

  if (prices.length >= 2) {
    faqs.push({
      question: `¿Qué versiones del ${name} tienen precio publicado?`,
      answer: `Las versiones con precio publicado son ${joinList(prices.map((price) => price.version))}.`,
    });
  }

  return faqs.filter(
    (item) => item.question.trim() && item.answer.trim() && !isAuditCopy(item.question) && !isAuditCopy(item.answer)
  );
}
