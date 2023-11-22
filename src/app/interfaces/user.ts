declare type UserRole = {
    _id: string,
    role: string
} | string

export interface User {
    _id?: string
    name?: string
    lastname?: string
    email: string
    password?: string
    phoneNumber?: string
    role?: UserRole | any
}