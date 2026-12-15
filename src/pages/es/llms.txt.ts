import type { APIRoute } from 'astro';

const content = `# Xiamen Carelong Co., Ltd.

> Fabricante y exportador chino de sujetadores de alta resistencia y piezas metálicas conformadas a medida, fundado en 2005. Certificado con IATF 16949 e ISO 9001. Atendemos compradores B2B en todo el mundo en los sectores automotriz, construcción, maquinaria y venta minorista.

Xiamen Carelong Co., Ltd. (Carelong) es un exportador y fabricante con sede en Xiamen de sujetadores y componentes metálicos conformados. Suministramos piezas estándar y personalizadas: pernos de maza, pernos de oruga, tuercas y arandelas, además de estampado, forjado, mecanizado, fundición a presión, soldadura, plástico/caucho y exhibidores. Apoyamos OEM/ODM, planos y muestras.

## Datos clave
- Fundación: 2005
- Certificaciones: IATF 16949 (automotriz, nivel de planta), ISO 9001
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
