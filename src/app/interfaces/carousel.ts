export interface Carousel {
    _id: string
    imgUrl: string | ArrayBuffer | null
    imgName: string
    title: string
    description: string
    selected?: boolean
    createdAt?: any
    updatedAt?: any
    __v?: any
}