import React from 'react';
import { ViewStyle, TextStyle } from 'react-native';
import { backgroundHours, UnavailableHours } from './Packer';
interface NewEventTime {
    hour: number;
    minutes: number;
    date?: string;
}
export interface TimelineHoursProps {
    start?: number;
    end?: number;
    date?: string;
    format24h?: boolean;
    onBackgroundLongPress?: (timeString: string, time: NewEventTime, type?: string) => void;
    onBackgroundLongPressOut?: (timeString: string, time: NewEventTime) => void;
    unavailableHours?: UnavailableHours[];
    backgroundFillHours?: backgroundHours[];
    unavailableHoursColor?: string;
    styles: {
        [key: string]: ViewStyle | TextStyle;
    };
    width: number;
    numberOfDays: number;
    timelineLeftInset?: number;
    testID?: string;
    halfHourLines?: boolean;
    unavailableHoursClick?: Function;
}
declare const _default: React.MemoExoticComponent<(props: TimelineHoursProps) => React.JSX.Element>;
export default _default;
//# sourceMappingURL=TimelineHours.d.ts.map