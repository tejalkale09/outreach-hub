import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://wrecckzceqwxlxomoptv.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndyZWNja3pjZXF3eGx4b21vcHR2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE5MDYyNTUsImV4cCI6MjA5NzQ4MjI1NX0.3YpuzEbIH6TQ-NgTriNB5-y-dUqSYvEI7xBQ2sPh-JU'

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
)