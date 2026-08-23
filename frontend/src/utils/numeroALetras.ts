const unidades = [
    '',
    'UNO',
    'DOS',
    'TRES',
    'CUATRO',
    'CINCO',
    'SEIS',
    'SIETE',
    'OCHO',
    'NUEVE',
]

const especiales: Record<number, string> = {
    10: 'DIEZ',
    11: 'ONCE',
    12: 'DOCE',
    13: 'TRECE',
    14: 'CATORCE',
    15: 'QUINCE',
    16: 'DIECISÉIS',
    17: 'DIECISIETE',
    18: 'DIECIOCHO',
    19: 'DIECINUEVE',
    20: 'VEINTE',
    21: 'VEINTIUNO',
    22: 'VEINTIDÓS',
    23: 'VEINTITRÉS',
    24: 'VEINTICUATRO',
    25: 'VEINTICINCO',
    26: 'VEINTISÉIS',
    27: 'VEINTISIETE',
    28: 'VEINTIOCHO',
    29: 'VEINTINUEVE',
}

const decenas = [
    '',
    '',
    'TREINTA',
    'CUARENTA',
    'CINCUENTA',
    'SESENTA',
    'SETENTA',
    'OCHENTA',
    'NOVENTA',
]

const centenas = [
    '',
    'CIENTO',
    'DOSCIENTOS',
    'TRESCIENTOS',
    'CUATROCIENTOS',
    'QUINIENTOS',
    'SEISCIENTOS',
    'SETECIENTOS',
    'OCHOCIENTOS',
    'NOVECIENTOS',
]

function convertirMenorDe100(numero: number): string {
    if (numero < 10) {
        return unidades[numero]
    }

    if (especiales[numero]) {
        return especiales[numero]
    }

    const decena = Math.floor(numero / 10)
    const unidad = numero % 10

    if (unidad === 0) {
        return decenas[decena]
    }

    return `${decenas[decena]} Y ${unidades[unidad]}`
}

function convertirMenorDe1000(numero: number): string {
    if (numero < 100) {
        return convertirMenorDe100(numero)
    }

    if (numero === 100) {
        return 'CIEN'
    }

    const centena = Math.floor(numero / 100)
    const resto = numero % 100

    if (resto === 0) {
        return centenas[centena]
    }

    return `${centenas[centena]} ${convertirMenorDe100(resto)}`
}

export function numeroALetras(valor: string): string {
    const numero = Number(valor)

    if (!Number.isInteger(numero) || numero < 0) {
        return ''
    }

    if (numero === 0) {
        return 'CERO'
    }

    if (numero < 1000) {
        return convertirMenorDe1000(numero)
    }

    return ''
}