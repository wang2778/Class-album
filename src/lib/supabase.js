import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://lppazzibukrhtknhgexg.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxwcGF6emlidWtyaHRrbmhnZXhnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY3NDcyODksImV4cCI6MjA5MjMyMzI4OX0.CDZZCVDZaGOs9MTBSvHD78qg1smZMA74O9niZiOCsx0';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
