const SUPABASE_URL = 'https://vkriiqmemyjexqtcqhwf.supabase.co/rest/v1/';
const SUPABASE_ANON_KEY = 'sb_publishable_kAdB_vsAB1ESUOQs_kjcUw_icPels5P';

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY
);