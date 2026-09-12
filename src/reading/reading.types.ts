export interface Reading {
    sensorId: string;
    sensorType: 'flow' | 'level' | 'quality' | 'pressure';
    value: number;
}