import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.57.4';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface VoteSubmission {
  team: 'varsity' | 'jv';
  voterName: string;
  jerseyNumber: string;
  votes: {
    queen_of_court: string;
    funniest: string;
    best_dancer: string;
    best_cheerleader: string;
    team_mom: string;
  };
  deviceFingerprint: string;
}

Deno.serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    const submission: VoteSubmission = await req.json();
    const { team, voterName, jerseyNumber, votes, deviceFingerprint } = submission;

    // Get IP address from request headers
    const ipAddress = req.headers.get('x-forwarded-for')?.split(',')[0].trim() 
                   || req.headers.get('x-real-ip') 
                   || 'unknown';

    // Validate voter name against roster
    const VARSITY_PLAYERS = [
      "Erin Huang", "Sophia Cline", "Sofia Bruno", "Victoria Urizar", "Margot Lantrade",
      "Anya Noya", "Julia Diaz", "Sophia Guzman", "Sara Hurtado", "Miranda Matos",
      "Sophia Moreau", "Victoria Menendez", "Katie Howarth", "Zoe Ulloa", "Liliana Carrero"
    ];
    
    const JV_PLAYERS = [
      "Mikella Alencastre", "Carina Rivalta", "Mia Lutz", "Yeslie Quevedo", "Aleshka Sosnowski",
      "Victoria Barazarte", "Camila Rodriguez", "Cristina Canfield", "Valentina Parra", "Valentina Martinez",
      "Victoria Gulyas", "Valeria Etchevers", "Alyssa Deriphonse", "Isabella Suarez", "Lauren Prigmore", "Isabella Rodriguez"
    ];

    const validPlayers = team === 'varsity' ? VARSITY_PLAYERS : JV_PLAYERS;
    
    if (!validPlayers.includes(voterName)) {
      console.error(`Invalid player name: ${voterName} for team: ${team}`);
      return new Response(
        JSON.stringify({ 
          error: `This name is not on the ${team === 'varsity' ? 'Varsity' : 'JV'} roster. Only team members can vote.` 
        }),
        { 
          status: 403,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        }
      );
    }

    const tableName = team === 'varsity' ? 'varsity_votes' : 'jv_votes';

    console.log(`Processing vote submission for ${team} team, jersey #${jerseyNumber}`);

    // Check for duplicate IP addresses (from different jersey numbers)
    const { data: ipMatches, error: ipError } = await supabase
      .from(tableName)
      .select('jersey_number, voter_name')
      .eq('ip_address', ipAddress)
      .neq('jersey_number', jerseyNumber);

    if (ipError) {
      console.error('Error checking IP duplicates:', ipError);
    }

    // Check for duplicate device fingerprints (from different jersey numbers)
    const { data: deviceMatches, error: deviceError } = await supabase
      .from(tableName)
      .select('jersey_number, voter_name')
      .eq('device_fingerprint', deviceFingerprint)
      .neq('jersey_number', jerseyNumber);

    if (deviceError) {
      console.error('Error checking device duplicates:', deviceError);
    }

    // Determine flagging status
    const isFlaggedIP = ipMatches && ipMatches.length > 0;
    const isFlaggedDevice = deviceMatches && deviceMatches.length > 0;
    let flagReason = null;

    if (isFlaggedIP && isFlaggedDevice) {
      const ipOthers = ipMatches.map((v: any) => `#${v.jersey_number} (${v.voter_name})`).join(', ');
      const deviceOthers = deviceMatches.map((v: any) => `#${v.jersey_number} (${v.voter_name})`).join(', ');
      flagReason = `Shared IP address with ${ipOthers}; Shared device with ${deviceOthers}`;
    } else if (isFlaggedIP) {
      const others = ipMatches.map((v: any) => `#${v.jersey_number} (${v.voter_name})`).join(', ');
      flagReason = `Shared IP address with ${others}`;
    } else if (isFlaggedDevice) {
      const others = deviceMatches.map((v: any) => `#${v.jersey_number} (${v.voter_name})`).join(', ');
      flagReason = `Shared device fingerprint with ${others}`;
    }

    console.log(`Flagging status: IP=${isFlaggedIP}, Device=${isFlaggedDevice}`);
    if (flagReason) {
      console.log(`Flag reason: ${flagReason}`);
    }

    // Insert vote with flagging metadata
    const { data, error } = await supabase
      .from(tableName)
      .insert({
        voter_name: voterName,
        jersey_number: jerseyNumber,
        queen_of_court: votes.queen_of_court,
        funniest: votes.funniest,
        best_dancer: votes.best_dancer,
        best_cheerleader: votes.best_cheerleader,
        team_mom: votes.team_mom,
        ip_address: ipAddress,
        device_fingerprint: deviceFingerprint,
        is_flagged_ip: isFlaggedIP,
        is_flagged_device: isFlaggedDevice,
        flag_reason: flagReason,
      })
      .select()
      .single();

    if (error) {
      console.error('Database error:', error);
      
      // Handle duplicate jersey number (unique constraint violation)
      if (error.code === '23505') {
        return new Response(
          JSON.stringify({ 
            error: 'duplicate_jersey',
            message: "You've already voted! Only one vote per player allowed." 
          }),
          { 
            status: 400, 
            headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
          }
        );
      }

      return new Response(
        JSON.stringify({ 
          error: 'database_error',
          message: 'Unable to save your vote. Please try again.' 
        }),
        { 
          status: 500, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      );
    }

    console.log('Vote submitted successfully:', data.id);

    return new Response(
      JSON.stringify({ 
        success: true, 
        isFlagged: isFlaggedIP || isFlaggedDevice,
        voteId: data.id 
      }),
      { 
        status: 200, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );

  } catch (error) {
    console.error('Unexpected error:', error);
    return new Response(
      JSON.stringify({ 
        error: 'server_error',
        message: 'An unexpected error occurred. Please try again.' 
      }),
      { 
        status: 500, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );
  }
});
