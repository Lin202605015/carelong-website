import type { APIRoute } from 'astro';

const content = `# Xiamen Carelong Co., Ltd. — Complete reference

> Manufacturer and exporter of high-tensile fasteners and custom metal-forming parts, founded 2005 in Xiamen, China. IATF 16949 and ISO 9001 certified. B2B supply worldwide.

## Company identity
- Legal name: Xiamen Carelong Co., Ltd.
- Short name: Carelong
- Founded: 2005
- Headquarters: 24/D, Hong Xiang Building, No.258, South Hubin Road, Xiamen, Fujian, China
- Business model: Manufacturer and export trading company
- Certifications: IATF 16949 (automotive sector, plant level); ISO 9001 (quality management)
- Service languages: English, Spanish, Chinese
- Sales contact: Jason@carelong.com.cn, +86-592-5185361
- Website: https://carelong.com.cn
- LinkedIn: https://www.linkedin.com/company/xiamen-carelong

## What we make
Carelong produces and sources standard and custom parts across these families:

1. Bolts and nuts: hub bolts, plow bolts, track bolts, segment bolts, flange nuts, hex nuts, nylon nuts, wheel nuts, slotted nuts, washers, square nuts.
2. Track bushing and track pin: bushings and pins for excavators and bulldozers, with an OEM cross-reference table covering major machine models.
3. Metal stamping parts: stainless steel, carbon steel, aluminum alloy, copper/brass, galvanized and aluzinc stamping.
4. Forging parts: hot-forged carbon and alloy steel components.
5. Machining parts: CNC turned and milled precision components.
6. Die casting parts: aluminum and zinc die castings.
7. Welding parts: welded metal assemblies and frames.
8. Plastic and rubber parts: injection-molded and rubber components.
9. Heavy equipment parts and auto parts: components for construction machinery and vehicles.
10. Tooling and moulds: custom tools and moulds.
11. Retail display racks: supermarket, wall-mounted, clothing, wooden and newspaper/magazine display racks.

## Manufacturing and quality
- In-house lines: metal stamping, high-strength fasteners, metal/plastic/rubber assembly.
- Partner plants (equity stakes): injection molding, sheet metal, stamping, welding, machining, rubber products — enabling cross-category integrated supply.
- Quality system: IATF 16949 and ISO 9001; material certificates and inspection available on request.
- Customization: OEM/ODM, drawings and samples accepted; custom packaging available.

## Doing business with us
- MOQ, lead time, samples, payment terms and shipping are described on the FAQ page.
- Payment, packaging and shipping methods: see https://carelong.com.cn/faq
- Inquiries: https://carelong.com.cn/contact or Jason@carelong.com.cn

## Complete page list (English)
- Home: https://carelong.com.cn/
- About: https://carelong.com.cn/about
- Capabilities: https://carelong.com.cn/capabilities
- Contact: https://carelong.com.cn/contact
- Factory: https://carelong.com.cn/factory
- Quality: https://carelong.com.cn/quality
- FAQ: https://carelong.com.cn/faq
- Products index: https://carelong.com.cn/products
- Bolts and nuts: https://carelong.com.cn/products/bolts-and-nuts
- Hub bolts: https://carelong.com.cn/products/bolts-and-nuts/hub-bolts
- Plow bolts: https://carelong.com.cn/products/bolts-and-nuts/plow-bolts
- Track bolts: https://carelong.com.cn/products/bolts-and-nuts/track-bolts
- Segment bolts: https://carelong.com.cn/products/bolts-and-nuts/segment-bolts
- Hex nuts: https://carelong.com.cn/products/bolts-and-nuts/hex-nuts
- Flange nuts: https://carelong.com.cn/products/bolts-and-nuts/flange-nuts
- Nylon nuts: https://carelong.com.cn/products/bolts-and-nuts/nylon-nuts
- Wheel nuts: https://carelong.com.cn/products/bolts-and-nuts/wheel-nuts
- Slotted nuts: https://carelong.com.cn/products/bolts-and-nuts/slotted-nuts
- Track bushing and track pin: https://carelong.com.cn/products/track-bushing-and-track-pin
- Stamping parts: https://carelong.com.cn/products/stamping-parts
- Die casting parts: https://carelong.com.cn/products/die-casting-parts
- Forging parts: https://carelong.com.cn/products/forging-parts
- Machining parts: https://carelong.com.cn/products/machining-parts
- Welding parts: https://carelong.com.cn/products/welding-parts
- Plastic and rubber parts: https://carelong.com.cn/products/plastic-rubber-parts
- Heavy equipment parts: https://carelong.com.cn/products/heavy-equipment-parts
- Auto parts: https://carelong.com.cn/products/auto-parts
- Other parts: https://carelong.com.cn/products/other-parts
- Tooling and moulds: https://carelong.com.cn/products/tooling-and-moulds
- Display racks: https://carelong.com.cn/products/display-rack
- News: https://carelong.com.cn/news

## Español
- Índice en español: https://carelong.com.cn/es/llms.txt
- Referencia completa en español: https://carelong.com.cn/es/llms-full.txt

## Machine-readable
- Short index: https://carelong.com.cn/llms.txt
- Sitemap: https://carelong.com.cn/sitemap.xml
`;

export const GET: APIRoute = () =>
  new Response(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400',
    },
  });
