// Local isolation proof only. Not a production advertising integration.
// Protocol carries only a whitelisted tool slug. No response contains user data.
export const VERSION=1;
export function permittedNavigation(event,{origin,source,slugs}){if(event.origin!==origin||event.source!==source)return null;const m=event.data;if(!m||typeof m!=='object'||Array.isArray(m)||Object.getPrototypeOf(m)!==Object.prototype&&Object.getPrototypeOf(m)!==null)return null;const keys=Object.keys(m);if(keys.length!==3||!keys.every(k=>['v','type','slug'].includes(k))||m.v!==VERSION||m.type!=='NAVIGATE_TOOL'||typeof m.slug!=='string'||m.slug.length>64||!slugs.has(m.slug))return null;return m.slug;}
export function navigationMessage(slug,slugs){if(typeof slug!=='string'||slug.length>64||!slugs.has(slug))throw Error('Unknown editor tool');return {v:VERSION,type:'NAVIGATE_TOOL',slug};}
