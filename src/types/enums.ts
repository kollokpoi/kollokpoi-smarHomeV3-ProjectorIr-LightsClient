export const ButtonSize = {
    SMALL: 50,
    MEDIUM: 70,
    LARGE: 150,
} as const

export type ButtonSize = typeof ButtonSize[keyof typeof ButtonSize]

export const AspectRatio = {
    RATIO_3_4: '3:4',
    RATIO_1_4: '1:4',
    RATIO_1_3: '1:3',
    RATIO_1_2: '1:2',
    RATIO_4_3: '4:3',
    RATIO_4_1: '4:1',
    RATIO_3_1: '3:1',
    RATIO_2_1: '2:1',
    RATIO_1_1: '1:1',
} as const

export type AspectRatio = typeof AspectRatio[keyof typeof AspectRatio]

export const IrCommand = {
    TURN_ON: 'turnOn',
    CONV: 'conv',
    BU: 'bu',
    COLDER: 'colder',
    HOTTER: 'hotter',
    LIGHT_UP: 'lightUp',
    LIGHT_DOWN: 'lightDown',
    DARK_MODE: 'darkMode',
    R: 'r',
    G: 'g',
    B: 'b',
    RGB_PAUSE: 'rgbPause',
    JUMP: 'jump',
    SLOW: 'slow',
} as const

export type IrCommand = typeof IrCommand[keyof typeof IrCommand]


export type Action =
    | { type: 'ir'; command: IrCommand }
    | { type: 'delay'; ms: number }
    | { type: 'script'; steps: Action[] }

export type Script = {

}