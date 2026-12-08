// Somente chave publicável (nunca service_role).
import {createClient} from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.4/+esm';
export const url='';
export const publicKey='';
export const db=url&&publicKey?createClient(url,publicKey):null;
