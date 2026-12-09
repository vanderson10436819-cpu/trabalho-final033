
// Entre no painel do Supabase e copie as informações do seu projeto.
// Project URL e chave anon/public ficam em Project Settings > API.

const SUPABASE_URL = "COLOQUE_AQUI_A_URL_DO_SEU_PROJETO";
const SUPABASE_ANON_KEY = "COLOQUE_AQUI_SUA_CHAVE_ANON_PUBLIC";

if (
    SUPABASE_URL.startsWith("https://") &&
    !SUPABASE_ANON_KEY.startsWith("COLOQUE")
) {
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";
    script.onload = () => {
        window.supabaseClient = window.supabase.createClient(
            SUPABASE_URL,
            SUPABASE_ANON_KEY
        );
    };
    document.head.appendChild(script);
}
