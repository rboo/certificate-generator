export function formatearFecha(fecha: string): string {
    if (!fecha) {
        return ''
    }

    const [anio, mes, dia] = fecha.split('-')

    if (!anio || !mes || !dia) {
        return ''
    }

    return `${dia}/${mes}/${anio}`
}