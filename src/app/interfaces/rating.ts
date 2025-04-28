export interface Rating {
    _id: string
    userId: string
    prodId: string
    rate: number
    comment: string
    createdAt?: any
    updatedAt?: any
}
