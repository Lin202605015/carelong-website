import type { APIRoute } from 'astro';

const content = `# Xiamen Carelong Co., Ltd.

> A Chinese manufacturer and exporter of high-tensile fasteners and custom metal-forming parts, founded in 2005. IATF 16949 and ISO 9001 certified. Serving B2B buyers worldwide in automotive, construction, machinery and retail.

Xiamen Carelong Co., Ltd. (Carelong) is a Xiamen-based exporter and manufacturer of fasteners and metal-formed components. We supply standard and custom parts: hub bolts, track bolts, nuts and washers, plus stamping, forging, machining, die casting, welding, plastic/rubber and display rack products. We support OEM/ODM, drawings and samples.

## Key facts
- Founded: 2005
- Certifications: IATF 16949 (automotive, plant level), ISO 9001
- Location: Xiamen, Fujian, China
- Business type: Manufacturer and trading company; B2B export
- Languages: English, Spanish, Chinese
- Contact: Jason@carelong.com.cn ; +86-592-5185361
- Capabilities: in-house stamping, high-strength fasteners, metal/plastic/rubber assembly; partner plants for injection molding, sheet metal, welding, machining and rubber

## Company
- [About Carelong](https://carelong.com.cn/about): company profile, history and certifications
- [Capabilities](https://carelong.com.cn/capabilities): manufacturing and supply-chain capabilities
- [Factory](https://carelong.com.cn/factory): production facilities
- [Quality](https://carelong.com.cn/quality): IATF 16949 and ISO 9001 quality control
- [FAQ](https://carelong.com.cn/faq): MOQ, lead time, OEM, samples, materials, payment, shipping
- [Contact](https://carelong.com.cn/contact): sales contact and inquiry

## Products
- [All products](https://carelong.com.cn/products): full product catalog
- [Bolts and nuts](https://carelong.com.cn/products/bolts-and-nuts): hub bolts, plow bolts, track bolts, segment bolts, hex/flange/nylon/wheel/slotted nuts
- [Track bushing and track pin](https://carelong.com.cn/products/track-bushing-and-track-pin): track bushings and pins with OEM cross-reference table
- [Stamping parts](https://carelong.com.cn/products/stamping-parts): custom metal stamping
- [Forging parts](https://carelong.com.cn/products/forging-parts): hot-forged components
- [Machining parts](https://carelong.com.cn/products/machining-parts): CNC machined parts
- [Die casting parts](https://carelong.com.cn/products/die-casting-parts): die cast components
- [Welding parts](https://carelong.com.cn/products/welding-parts): welded assemblies
- [Plastic and rubber parts](https://carelong.com.cn/products/plastic-rubber-parts): injection and rubber parts
- [Auto parts](https://carelong.com.cn/products/auto-parts): automotive components
- [Heavy equipment parts](https://carelong.com.cn/products/heavy-equipment-parts): parts for heavy machinery
- [Display racks](https://carelong.com.cn/products/display-rack): retail and supermarket display racks
- [Tooling and moulds](https://carelong.com.cn/products/tooling-and-moulds): tooling and moulds

## News and insights
- [News](https://carelong.com.cn/news): industry articles on fasteners and metal forming

## Español
- Spanish version of this file: https://carelong.com.cn/es/llms.txt
- Spanish homepage: https://carelong.com.cn/es

## Machine-readable
- Full text: https://carelong.com.cn/llms-full.txt
- Sitemap: https://carelong.com.cn/sitemap.xml
`;

export const GET: APIRoute = () =>
  new Response(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400',
    },
  });
