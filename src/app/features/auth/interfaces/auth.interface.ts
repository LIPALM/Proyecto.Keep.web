export interface LoginRequest{
    usuario: string;
    password: string;
}

export interface LoginResponse{
    token: string;
    user: {
        id: number;
        usuario: string;
    }
}