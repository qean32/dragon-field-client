import type { cardFormSchema } from '@/model';

export const nameProject = 'DragonField';
export const slogan = 'Поле дракона';

type KitType = {
    defaultValues?: Partial<cardFormSchema>;
    aspect: number;
};

export enum modeEnum {
    update = "update",
    create = "create"
}

export const createCardKit: Record<string, KitType> = {
    character: {
        aspect: 4 / 5,
        defaultValues: { categoryId: 1 },
    },
    entity: {
        aspect: 1,
        defaultValues: { categoryId: 2 },
    },
    item: {
        aspect: 1,
        defaultValues: { categoryId: 3 },
    },
    mechanics: {
        aspect: 4 / 3,
        defaultValues: { categoryId: 4 },
    },
    map: {
        aspect: 4 / 3,
        defaultValues: { categoryId: 5 },
    },
};

export const tip = [
    'Общайтесь с командой — хорошая коммуникация важна для успеха.',
    'Знайте свою роль — используйте сильные стороны вашего персонажа.',
    'Планируйте заранее — думайте о тактике и возможных сценариях.',
    'Не бойтесь экспериментировать — иногда неожиданные идеи работают лучше.',
    'Следите за ресурсами — здоровье, заклятия, снаряжение.',
    'Внимательно слушайте ведущего — он расскажет важные детали и подсказки.',
    'Развивайте персонажа — выбирайте навыки и черты, которые дополняют команду.',
    'Не злоупотребляйте магией и мощными способностями — оставляйте их на важные моменты.',
    'Получайте удовольствие — игра создается для развлечения.',
    'Будьте терпеливы и уважайте других — командная игра важнее победы.',
] as const;
