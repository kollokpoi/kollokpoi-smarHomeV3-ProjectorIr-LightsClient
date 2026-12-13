import { PowerIcon, SunIcon, MoonIcon, MinusCircleIcon, PlusCircleIcon } from "@heroicons/vue/24/outline";
import type { ButtonLine } from "./buttonSettings";
import { AspectRatio, ButtonSize, IrCommand } from "./enums";

export const baseButtons: ButtonLine[] = [
    {
        buttons: [
            {
                size: ButtonSize.MEDIUM,
                icon: PowerIcon,
                background: 'red',
                aspectRatio: AspectRatio.RATIO_2_1,
                action: { type: 'ir', command: IrCommand.TURN_ON }
            },
        ],
        styles: {
            justify: 'justify-center',
            width: 'w-full',
            marginBottom: 'mb-5'
        }
    },
    {
        buttons: [
            {
                size: ButtonSize.SMALL,
                text: "Conv",
                aspectRatio: AspectRatio.RATIO_1_1,
                action: { type: 'ir', command: IrCommand.CONV }
            },
            {
                size: ButtonSize.SMALL,
                text: "BU",
                aspectRatio: AspectRatio.RATIO_1_1,
                action: { type: 'ir', command: IrCommand.TURN_ON }
            },
        ],
        styles: {
            justify: 'justify-around',
            width: 'w-full',
            marginBottom: 'mb-3'
        }
    },
    {
        buttons: [
            {
                size: ButtonSize.MEDIUM,
                icon: SunIcon,
                text: "+",
                background: 'transparent',
                aspectRatio: AspectRatio.RATIO_1_1,
                action: { type: 'ir', command: IrCommand.LIGHT_UP },
            },
        ],
        styles: {
            justify: 'justify-center',
            width: 'w-full',
            marginBottom: 'mb-0'
        }
    },
    {
        buttons: [
            {
                size: ButtonSize.MEDIUM,
                icon: MinusCircleIcon,
                background: 'transparent',
                aspectRatio: AspectRatio.RATIO_1_1,
                action: { type: 'ir', command: IrCommand.COLDER },
            },
            {
                size: ButtonSize.MEDIUM,
                icon: MoonIcon,
                background: 'transparent',
                aspectRatio: AspectRatio.RATIO_1_1,
                action: { type: 'ir', command: IrCommand.DARK_MODE },
            },
            {
                size: ButtonSize.MEDIUM,
                icon: PlusCircleIcon,
                background: 'transparent',
                aspectRatio: AspectRatio.RATIO_1_1,
                action: { type: 'ir', command: IrCommand.HOTTER },
            },
        ],
        styles: {
            justify: 'justify-center',
            width: 'w-full',
            marginBottom: 'mb-0'
        }
    },
    {
        buttons: [
            {
                size: ButtonSize.MEDIUM,
                icon: SunIcon,
                text: "-",
                background: 'transparent',
                aspectRatio: AspectRatio.RATIO_1_1,
                action: { type: 'ir', command: IrCommand.LIGHT_DOWN },
            },
        ],
        styles: {
            justify: 'justify-center',
            width: 'w-full',
            marginBottom: 'mb-7'
        }
    },
    {
        buttons: [
            {
                size: ButtonSize.LARGE,
                text: "R",
                background: 'red',
                aspectRatio: AspectRatio.RATIO_4_1,
                action: { type: 'ir', command: IrCommand.R },
            },
            {
                size: ButtonSize.LARGE,
                text: "G",
                background: 'green',
                aspectRatio: AspectRatio.RATIO_4_1,
                action: { type: 'ir', command: IrCommand.G },
            },
            {
                size: ButtonSize.LARGE,
                text: "B",
                background: 'blue',
                aspectRatio: AspectRatio.RATIO_4_1,
                action: { type: 'ir', command: IrCommand.B },
            },
        ],
        styles: {
            justify: 'justify-center',
            width: 'w-full',
            marginBottom: 'mb-5'
        }
    },
    {
        buttons: [
            {
                size: ButtonSize.SMALL,
                text: "RGB",
                aspectRatio: AspectRatio.RATIO_1_1,
                action: { type: 'ir', command: IrCommand.RGB_PAUSE }
            },
            {
                size: ButtonSize.SMALL,
                text: "Jump",
                aspectRatio: AspectRatio.RATIO_1_1,
                action: { type: 'ir', command: IrCommand.JUMP }
            },
        ],
        styles: {
            justify: 'justify-around',
            width: 'w-full',
            marginBottom: 'mb-3'
        }
    },
    {
        buttons: [
            {
                size: ButtonSize.SMALL,
                text: "R",
                aspectRatio: AspectRatio.RATIO_1_1,
                action: { type: 'ir', command: IrCommand.SLOW },
            },
        ],
        styles: {
            justify: 'justify-center',
            width: 'w-full',
            marginBottom: 'mb-5'
        }
    },
]