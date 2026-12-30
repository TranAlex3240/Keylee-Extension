export interface Key {
    websiteName: string;
    username: string;
    password: string;
    id: number;
    createdAt: string;
    updatedAt: string;
}

export interface KeyForm {
    websiteName: string;
    username: string;
    password: string;
}

export interface PopupPosition {
    x: number;
    y: number;
}