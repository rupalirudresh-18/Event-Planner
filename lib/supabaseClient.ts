import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://ghqgzjortsbeayytmooc.supabase.co";
const supabaseKey = "sb_publishable_EbcfRfCnrQ8846X6VfPOQg_vy1BaP-v";

export const supabase = createClient(supabaseUrl, supabaseKey);