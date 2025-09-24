export enum Role {
    Vocals = 'vocals',
    Rap = "rap",
    Guitar = 'guitar',
    Drums = 'drums',
    Bass = 'bass',
    Keys = 'keys',
    DJ = 'dj'
}

export type Member = {
    name: string;
    roles: Role[];
    yearsActive: [number, number?];
};