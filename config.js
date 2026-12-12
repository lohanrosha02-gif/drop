// Public HTTPS endpoint; no database password or privileged key is shipped.
export const url='https://ep-broad-sky-av98gd93.c-11.us-east-1.aws.neon.tech/neondb';
export const rest='https://ep-broad-sky-av98gd93.apirest.c-11.us-east-1.aws.neon.tech/neondb/rest/v1';
let pending;
export function getDb(){return pending||(pending=import('https://esm.sh/@neon/neon-js/supabase').then(m=>m.createClient(url)).catch(e=>{pending=null;throw e}))}
export async function catalog(){
  // Public read first; the SDK obtains an anonymous access token when required.
  try{const response=await fetch(rest+'/drop_products?select=*&active=eq.true&order=name.asc',{signal:AbortSignal.timeout(8000)});if(response.ok){const rows=await response.json();if(Array.isArray(rows))return rows}}catch{}
  const db=await getDb();const {data,error}=await db.from('drop_products').select('*').eq('active',true).order('name');if(error)throw error;return data;
}
