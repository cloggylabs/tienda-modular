-- Productos de prueba, solo para Cloggy Labs. Se puede repetir: no cambia nada que ya exista.
-- npx wrangler d1 execute DB --remote --file=db/prueba-cloggy-labs.sql
INSERT INTO products (store_id, slug, name, description, price, status, featured, availability, production_days, position)
SELECT s.id, v.column1, v.column2, 'Producto de prueba. Todavía no está a la venta.', v.column3, 'active', 1, 'made_to_order', '3 a 5 días hábiles', v.column4
FROM (VALUES
  ('prueba-cloggy-enamorada', 'Cloggy Enamorada (prueba)', 39900, 0),
  ('prueba-corazon-pixel', 'Lámpara Corazón Pixel (prueba)', 139900, 10),
  ('prueba-rana-pixel', 'Lámpara Rana Pixel (prueba)', 169900, 20),
  ('prueba-alcancia-cloggy', 'Alcancía Cloggy (prueba)', 79900, 30),
  ('prueba-duna-corazon', 'Bandeja Duna Corazón (prueba)', 29900, 40),
  ('prueba-combo-cita', 'Combo Cita (prueba)', 64900, 50)
) AS v, stores s
WHERE s.slug = 'cloggy-labs'
ON CONFLICT(store_id, slug) DO NOTHING;
