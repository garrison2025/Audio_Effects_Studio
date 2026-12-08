// RFC 9309-style group selection and longest matching rule. Used for diagnostics,
// not a replacement for each engine's own robots parser.
export function crawlAllowed(text,agent,path='/'){
 const groups=[];let group=null,hasRule=false;
 for(const raw of text.split(/\r?\n/)){
  const line=raw.split('#')[0].trim(),m=line.match(/^([^:]+):\s*(.*)$/);if(!m)continue;
  const key=m[1].trim().toLowerCase(),value=m[2].trim();
  if(key==='user-agent'){if(!group||hasRule){group={agents:[],rules:[]};groups.push(group);hasRule=false;}group.agents.push(value.toLowerCase());}
  else if(group&&['allow','disallow'].includes(key)){hasRule=true;if(value)group.rules.push({allow:key==='allow',pattern:value});}
 }
 const token=agent.toLowerCase(),exact=groups.filter(g=>g.agents.includes(token)),selected=exact.length?exact:groups.filter(g=>g.agents.includes('*'));
 const matches=selected.flatMap(g=>g.rules).filter(r=>{
 const end=r.pattern.endsWith('$'),p=end?r.pattern.slice(0,-1):r.pattern;
 const rx=p.split('*').map(s=>s.replace(/[.*+?^\${}()|[\]\\]/g,'\\$&')).join('.*');
 return new RegExp('^'+rx+(end?'$':'')).test(path);
 }).sort((a,b)=>b.pattern.replace(/[*$]/g,'').length-a.pattern.replace(/[*$]/g,'').length||Number(b.allow)-Number(a.allow));
 return matches[0]?.allow??true;
}
