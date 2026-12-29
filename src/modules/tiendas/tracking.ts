// Medición de anuncios con el píxel de Meta. El id de cada tienda se escribe en el panel.
import type { StoreSettings } from './settings';

export interface TrackEvent {
  name: 'ViewContent' | 'AddToCart' | 'InitiateCheckout' | 'Purchase';
  data: { value: number; currency: 'COP'; content_type: 'product'; content_ids: string[] };
  /** Evita contar dos veces el mismo evento. */
  id?: string;
}

export function trackEvent(name: TrackEvent['name'], value: number, productIds: (number | null)[], id?: string): TrackEvent {
  const content_ids = productIds.filter((p) => p !== null).map(String);
  return { name, data: { value, currency: 'COP', content_type: 'product', content_ids }, id };
}

export const PIXEL_ID = /^\d{10,20}$/;

export function pixelId(settings: StoreSettings): string | null {
  const id = String(settings.metaPixelId ?? '');
  return PIXEL_ID.test(id) ? id : null;
}

/**
 * La dirección de un pedido es su llave secreta y el píxel manda a Meta la dirección de la página,
 * así que ahí nunca se carga. La compra se mide en /gracias, que no lleva la clave.
 */
export const canTrack = (pathname: string) => !/^\/pedido(\/|$)/.test(pathname);

/** Lleva a /gracias la clave del pedido recién creado. */
export const PURCHASE_COOKIE = 'tm_compra';
