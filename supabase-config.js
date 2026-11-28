// ضع هنا رابط مشروعك ومفتاح anon من Supabase (Project Settings > API)
const sb=supabase.createClient('https://ebyuirazskzdxrxygrmf.supabase.co','sb_publishable_-4gGb59j2rxTSejI48kpxA_oL37YZqa');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>Number(n).toLocaleString('en-US');
const nowIso=()=>new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,16);
const show=ts=>ts.replace('T','  ');
