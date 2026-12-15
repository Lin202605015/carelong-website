import type { APIRoute } from 'astro';

const content = `# Xiamen Carelong Co., Ltd. — Referencia completa

> Fabricante y exportador de sujetadores de alta resistencia y piezas metálicas conformadas a medida, fundado en 2005 en Xiamen, China. Certificado con IATF 16949 e ISO 9001. Suministro B2B en todo el mundo.

## Identidad de la empresa
- Razón social: Xiamen Carelong Co., Ltd.
- Nombre corto: Carelong
- Fundación: 2005
- Sede: 24/D, Hong Xiang Building, No.258, South Hubin Road, Xiamen, Fujian, China
- Modelo de negocio: Fabricante y empresa comercial de exportación
- Certificaciones: IATF 16949 (sector automotriz, nivel de planta); ISO 9001 (gestión de calidad)
- Idiomas de atención: Inglés, español, chino
- Contacto comercial: Jason@carelong.com.cn, +86-592-5185361
- Sitio web: https://carelong.com.cn
- LinkedIn: https://www.linkedin.com/company/xiamen-carelong

## Qué fabricamos
Carelong produce y suministra piezas estándar y personalizadas en estas familias:

1. Pernos y tuercas: pernos de maza, pernos de arado, pernos de oruga, pernos de segmento, tuercas de brida, hexagonales, de nailon, de rueda, ranuradas, arandelas, tuercas cuadradas.
2. Buje y pasador de oruga: bujes y pasadores para excavadoras y bulldozers, con tabla de referencia cruzada OEM de modelos de maquinaria principales.
3. Piezas de estampado metálico: acero inoxidable, acero al carbono, aleación de aluminio, cobre/latón, galvanizado y aluzinc.
4. Piezas de forja: componentes forjados en caliente de acero al carbono y aleado.
5. Piezas mecanizadas: componentes de precisión torneados y fresados por CNC.
6. Piezas de fundición a presión: fundiciones de aluminio y zinc.
7. Piezas soldadas: ensambles y estructuras metálicas soldadas.
8. Piezas de plástico y caucho: componentes moldeados por inyección y de caucho.
9. Piezas para equipos pesados y autopartes: componentes para maquinaria de construcción y vehículos.
10. Utillajes y moldes: herramientas y moldes a medida.
11. Exhibidores comerciales: exhibidores de supermercado, de pared, de ropa, de madera y de periódicos/revistas.

## Fabricación y calidad
- Líneas propias: estampado metálico, sujetadores de alta resistencia, ensamble metal/plástico/caucho.
- Plantas asociadas (con participación): moldeo por inyección, chapa metálica, estampado, soldadura, mecanizado, productos de caucho — permiten suministro integrado multcategoría.
- Sistema de calidad: IATF 16949 e ISO 9001; certificados de material e inspección disponibles a solicitud.
- Personalización: OEM/ODM, se aceptan planos y muestras; empaquetado personalizado disponible.

## Cómo hacer negocios con nosotros
- MOQ, plazos de entrega, muestras, condiciones de pago y envío se describen en la página de preguntas frecuentes.
- Condiciones de pago, empaquetado y envío: https://carelong.com.cn/es/faq
- Consultas: https://carelong.com.cn/es/contact o Jason@carelong.com.cn

## Listado completo de páginas (español)
- Inicio: https://carelong.com.cn/es
- Sobre nosotros: https://carelong.com.cn/es/about
- Capacidades: https://carelong.com.cn/es/capabilities
- Contacto: https://carelong.com.cn/es/contact
- Fábrica: https://carelong.com.cn/es/factory
- Calidad: https://carelong.com.cn/es/quality
- Preguntas frecuentes: https://carelong.com.cn/es/faq
- Productos: https://carelong.com.cn/es/products
- Pernos y tuercas: https://carelong.com.cn/es/products/bolts-and-nuts
- Pernos de maza: https://carelong.com.cn/es/products/bolts-and-nuts/hub-bolts
- Pernos de arado: https://carelong.com.cn/es/products/bolts-and-nuts/plow-bolts
- Pernos de oruga: https://carelong.com.cn/es/products/bolts-and-nuts/track-bolts
- Pernos de segmento: https://carelong.com.cn/es/products/bolts-and-nuts/segment-bolts
- Tuercas hexagonales: https://carelong.com.cn/es/products/bolts-and-nuts/hex-nuts
- Tuercas de brida: https://carelong.com.cn/es/products/bolts-and-nuts/flange-nuts
- Tuercas de nailon: https://carelong.com.cn/es/products/bolts-and-nuts/nylon-nuts
- Tuercas de rueda: https://carelong.com.cn/es/products/bolts-and-nuts/wheel-nuts
- Tuercas ranuradas: https://carelong.com.cn/es/products/bolts-and-nuts/slotted-nuts
- Buje y pasador de oruga: https://carelong.com.cn/es/products/track-bushing-and-track-pin
- Piezas de estampado: https://carelong.com.cn/es/products/stamping-parts
- Piezas de fundición a presión: https://carelong.com.cn/es/products/die-casting-parts
- Piezas de forja: https://carelong.com.cn/es/products/forging-parts
- Piezas mecanizadas: https://carelong.com.cn/es/products/machining-parts
- Piezas soldadas: https://carelong.com.cn/es/products/welding-parts
- Piezas de plástico y caucho: https://carelong.com.cn/es/products/plastic-rubber-parts
- Piezas para equipos pesados: https://carelong.com.cn/es/products/heavy-equipment-parts
- Autopartes: https://carelong.com.cn/es/products/auto-parts
- Utillajes y moldes: https://carelong.com.cn/es/products/tooling-and-moulds
- Exhibidores: https://carelong.com.cn/es/products/display-rack
- Noticias: https://carelong.com.cn/es/news

## English
- Índice en inglés: https://carelong.com.cn/llms.txt
- Referencia completa en inglés: https://carelong.com.cn/llms-full.txt

## Legible por máquina
- Índice corto: https://carelong.com.cn/es/llms.txt
- Mapa del sitio: https://carelong.com.cn/sitemap.xml
`;

export const GET: APIRoute = () =>
  new Response(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400',
    },
  });
