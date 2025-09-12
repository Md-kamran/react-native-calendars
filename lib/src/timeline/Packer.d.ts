import { Event, PackedEvent } from './EventBlock';
interface PopulateOptions {
    screenWidth?: number;
    dayStart?: number;
    hourBlockHeight?: number;
    overlapEventsSpacing?: number;
    rightEdgeSpacing?: number;
}
export interface UnavailableHours {
    start: number;
    end: number;
    color: string;
    lineColor: string;
    type: string;
}
export interface backgroundHours {
    start: number;
    end: number;
    color: string;
    backgroundColor: string;
}
interface UnavailableHoursOptions {
    hourBlockHeight?: number;
    dayStart: number;
    dayEnd: number;
}
export declare const HOUR_BLOCK_HEIGHT = 80;
export declare function populateEvents(_events: Event[], populateOptions: PopulateOptions): PackedEvent[];
export declare function buildUnavailableHoursBlocks(unavailableHours: UnavailableHours[] | undefined, options: UnavailableHoursOptions): ({
    top: number;
    height: number;
} | undefined)[];
export declare function buildBackgroundFillHoursBlocks(backgroundFillHours: backgroundHours[] | undefined, options: UnavailableHoursOptions): ({
    top: number;
    height: number;
    backgroundColor: string;
} | undefined)[];
export {};
//# sourceMappingURL=Packer.d.ts.map