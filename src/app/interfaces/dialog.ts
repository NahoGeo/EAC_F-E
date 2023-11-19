import { TemplateRef } from "@angular/core"

export interface Dialog {
    title?: string,
    content?: string
    template?: TemplateRef<any> | null,
    buttons?: DialogButtons
}

interface DialogButtons {
    close: boolean,
    cancel: boolean,
    accept: boolean
}
