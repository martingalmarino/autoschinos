import { chargeTimeModels, type ChargeTimeModel } from '@/data/charge-time-models';
import { modelPhotoAlt } from '@/data/model-images';
import { getAllModels, isIndexableModel, modelPath } from '@/lib/models';

export interface ChargeTimeChoice extends ChargeTimeModel {
  href: string;
  image: string;
  imageAlt: string;
}

export function chargeTimeChoices(): ChargeTimeChoice[] {
  const models = new Map(getAllModels().map((model) => [model.id, model]));
  return chargeTimeModels.flatMap((entry) => {
    const model = models.get(entry.modelId);
    if (!model || !isIndexableModel(model)) return [];
    return [
      {
        ...entry,
        href: modelPath(model),
        image: model.imagen,
        imageAlt: modelPhotoAlt(model),
      },
    ];
  });
}
