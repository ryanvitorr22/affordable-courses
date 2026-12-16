const SUPABASE_URL = "https://baplkeewvbawieadcfzg.supabase.co/rest/v1/";
const SUPABASE_KEY = "sb_publishable_cQxjPhyVlgRTnAgYD_ay0g_mXT7r90-";

window.supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);