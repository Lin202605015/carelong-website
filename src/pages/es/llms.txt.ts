import type { APIRoute } from 'astro';

const content = `# Xiamen Carelong Co., Ltd.

> Exportador chino de sujetadores de alta resistencia y piezas metálicas conformadas a medida. Xiamen Carelong Co., Ltd. se estableció en 2005 como empresa comercial de exportación certificada ISO 9001; su planta de fabricación asociada, fundada en 1984, cuenta con IATF 16949. Capacidad mensual: 10 millones de piezas. Atendemos compradores B2B en todo el mundo.

Xiamen Carelong Co., Ltd. (Carelong) es un exportador y fabricante con sede en Xiamen de sujetadores y componentes metálicos conformados. Suministramos piezas estándar y personalizadas: pernos de maza, pernos de oruga, tuercas y arandelas, además de estampado, forjado, mecanizado, fundición a presión, soldadura, plástico/caucho y exhibidores. Apoyamos OEM/ODM, planos y muestras.

## Datos clave
- Fundación de la empresa comercial de exportación: 2005
- Fundación de la planta de fabricación asociada: 1984
- Capacidad mensual de producción: 10 millones de piezas
- Certificaciones: ISO 9001 (empresa comercial de exportación); IATF 16949 (planta de fabricación, sector automotriz)
- Ubicación: Xiamen, Fujian, China
- Tipo de negocio: Fabricante y empresa comercial de exportación; venta B2B
- Idiomas: Inglés, español, chino
- Contacto: Jason@carelong.com.cn ; +86-592-5185361
- Capacidades: estampado, sujetadores de alta resistencia, ensamble metal/plástico/caucho propios; plantas asociadas para moldeo por inyección, chapa, soldadura, mecanizado y caucho

## Empresa
- Sobre Carelong: https://carelong.com.cn/es/about
- Capacidades: https://carelong.com.cn/es/capabilities
- Fábrica: https://carelong.com.cn/es/factory
- Calidad: https://carelong.com.cn/es/quality
- Preguntas frecuentes: https://carelong.com.cn/es/faq
- Contacto: https://carelong.com.cn/es/contact

## Productos
- Todos los productos: https://carelong.com.cn/es/products
- Pernos y tuercas: https://carelong.com.cn/es/products/bolts-and-nuts
- Buje y pasador de oruga: https://carelong.com.cn/es/products/track-bushing-and-track-pin
- Piezas de estampado: https://carelong.com.cn/es/products/stamping-parts
- Piezas de forja: https://carelong.com.cn/es/products/forging-parts
- Piezas mecanizadas: https://carelong.com.cn/es/products/machining-parts
- Piezas de fundición a presión: https://carelong.com.cn/es/products/die-casting-parts
- Piezas soldadas: https://carelong.com.cn/es/products/welding-parts
- Piezas de plástico y caucho: https://carelong.com.cn/es/products/plastic-rubber-parts
- Piezas para equipos pesados: https://carelong.com.cn/es/products/heavy-equipment-parts
- Autopartes: https://carelong.com.cn/es/products/auto-parts
- Exhibidores: https://carelong.com.cn/es/products/display-rack
- Utillajes y moldes: https://carelong.com.cn/es/products/tooling-and-moulds

## Guías de compra B2B
- [Cómo elegir pernos de maza: guía para compradores B2B](https://carelong.com.cn/es/news/how-to-choose-hub-bolts): grados, tipo de cabeza, referencias OEM, material, recubrimiento y par de apriete
- [DIN 931 vs DIN 985: qué perno hexagonal elegir](https://carelong.com.cn/es/news/din-931-vs-din-985): rosca parcial vs total, tabla comparativa y errores frecuentes

## Noticias
- Noticias y artículos: https://carelong.com.cn/es/news

## English
- This file in English: https://carelong.com.cn/llms.txt
- English homepage: https://carelong.com.cn

## Legible por máquina
- Texto completo: https://carelong.com.cn/es/llms-full.txt
- Mapa del sitio: https://carelong.com.cn/sitemap.xml
`;

export const GET: APIRoute = () =>
  new Response(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400',
    },
  });
