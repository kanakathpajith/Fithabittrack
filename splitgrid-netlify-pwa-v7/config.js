// SplitGrid Optional External Cloud Config
// When deployed to Netlify (via Git, Netlify CLI, or logged-in Netlify project upload),
// SplitGrid automatically detects and uses its built-in Netlify Functions + Netlify Blobs backend —
// NO external database and NO keys below are needed!
//
// Leave these blank to use Netlify's built-in backend (or Local Vault when opened offline).

window.SPLITGRID_CONFIG = {
  supabaseUrl: '',
  supabaseAnonKey: '',
};
