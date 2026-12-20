/**
 * Comutatorul membershipului „Fă pace cu banii tăi".
 * false = porți închise: toate butoanele duc la lista de așteptare.
 * true  = porți deschise: butoanele duc la plată, în Stripe.
 * Linkurile Stripe se activează/dezactivează separat, în Stripe. Se refolosesc aceleași linkuri.
 */
export const MEMBERSHIP_DESCHIS: boolean = false

const STRIPE_MONTHLY = 'https://buy.stripe.com/cNi8wQ5EW5Nk2td9pK6Vq05'
const STRIPE_ANNUAL = 'https://buy.stripe.com/6oU14o6J05Nk0l5gSc6Vq06'
const LISTA_DE_ASTEPTARE = '/lista-de-asteptare-membership.html'

export const LINK_LUNAR = MEMBERSHIP_DESCHIS ? STRIPE_MONTHLY : LISTA_DE_ASTEPTARE
export const LINK_ANUAL = MEMBERSHIP_DESCHIS ? STRIPE_ANNUAL : LISTA_DE_ASTEPTARE

export const BUTON_LISTA = 'Mă înscriu pe lista de așteptare'
export const NOTA_INCHIS = 'Înscrierile în membership sunt închise acum. Te poți înscrie pe lista de așteptare.'
