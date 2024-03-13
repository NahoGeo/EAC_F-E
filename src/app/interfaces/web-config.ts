declare type ConfigName = 'topProd' | 'asCarousel'

export interface WebConfig {
    _id?: string
    configName: ConfigName
    status: boolean
    createdAt?: string
    updatedAt?: string
}
