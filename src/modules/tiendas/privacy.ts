// Aviso y autorización de datos personales. Se activa por tienda en Ajustes generales.
import type { StoreSettings } from './settings';

/** Fecha de la versión vigente del texto de /privacidad. Cámbiala si cambia el texto. */
export const PRIVACY_UPDATED = '28 de diciembre de 2026';

export const PRIVACY_CONTACT_MAX = 400;

export function privacyConfig(settings: StoreSettings) {
  return {
    enabled: settings.privacyEnabled === true,
    contact: String(settings.privacyContact ?? '').trim().slice(0, PRIVACY_CONTACT_MAX),
  };
}
