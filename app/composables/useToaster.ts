const toastId = 'toast-id'

const colorToastSuccess = 'success'
const colorToastError = 'error'
const colorToastWarning = 'warning'
const colorToastInfo = 'info'
const colorToastNotify = 'neutral'

let toastCount = 0

function generateToastId() {
    toastCount++
    return `${toastId}-${Date.now()}-${toastCount}`
}

export function useToaster() {
    const toast = useToast()

    const baseAdd = ({
        id = generateToastId(),
        description,
        title,
        icon,
        color,
        progress = true,
        duration = 5000
    }: {
        id?: string,
        description: string,
        title: string,
        icon: string,
        color: "error" | "primary" | "secondary" | "success" | "info" | "warning" | "neutral"
        progress?: boolean,
        duration?: number | undefined
    }) => {
        toast.add({
            id,
            title,
            description,
            icon,
            color,
            progress,
            duration,
        })
    }

    const methods = {
        success: ({
            description,
            title = 'Sucesso',
            icon = 'material-symbols:check-circle'
        }: {
            description: string,
            title?: string,
            icon?: string
        }) => { baseAdd({ description, title, icon, color: colorToastSuccess }) },

        error: ({
            description,
            title = 'Erro',
            icon = 'material-symbols:dangerous'
        }: {
            description: string,
            title?: string,
            icon?: string
        }) => { baseAdd({ description, title, icon, color: colorToastError }) },

        warning: ({
            description,
            title = 'Atenção',
            icon = 'material-symbols:warning'
        }: {
            description: string,
            title?: string,
            icon?: string
        }) => { baseAdd({ description, title, icon, color: colorToastWarning }) },

        info: ({
            description,
            title = 'Informação',
            icon = 'material-symbols:info'
        }: {
            description: string,
            title?: string,
            icon?: string
        }) => { baseAdd({ description, title, icon, color: colorToastInfo }) },

        notify: ({
            description,
            title = 'Notificação',
            icon = 'material-symbols:notifications'
        }: {
            description: string,
            title?: string,
            icon?: string
        }) => { baseAdd({ description, title, icon, color: colorToastNotify }) },

        promise: ({
            promise,
            loading,
            success,
            error,
            icon = useLoadingIcon()
        }: {
            promise: Promise<any>;
            loading: string;
            success?: string;
            error?: string;
            icon?: string;
        }) => {
            const id = generateToastId()

            toast.add({
                id,
                title: 'Aguarde',
                description: loading,
                icon,
                color: colorToastNotify,
                progress: false,
                duration: 30000,
            })

            promise
                .then((resp) => {
                    toast.remove(id)
                    methods.success({
                        description: success || resp?.message,
                    })
                })
                .catch((err) => {
                    toast.remove(id)
                    methods.error({
                        description: error || err?.data?.error || err?.message
                    })
                })
        }
    }

    const { success, error, warning, info, notify, promise } = methods

    return {
        success,
        error,
        warning,
        info,
        notify,
        promise,
    }
}
