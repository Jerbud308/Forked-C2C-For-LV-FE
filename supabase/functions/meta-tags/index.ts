import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface MetaTags {
  title: string;
  description: string;
  ogImage: string;
  twitterImage: string;
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const url = new URL(req.url);
    const path = url.pathname;
    
    // Remove the '/meta-tags' prefix to get the actual route
    const route = (path.replace('/meta-tags', '') || '/').trim().toLowerCase();

    console.log(`[v2.0] Meta tags request for path: ${path}, extracted route: "${route}"`);
    console.log(`[v2.0] Route starts with /cbhs? ${route.startsWith('/cbhs')}`);
    console.log(`[v2.0] Route starts with /waterwisefl? ${route.startsWith('/waterwisefl')}`);

    // Determine meta tags based on route
    let metaTags: MetaTags;
    let redirectUrl = '';
    let canonicalUrl = 'https://everpeakai.com';

    if (route.startsWith('/cbhs')) {
      metaTags = {
        title: "2025 Team Awards | '25 CBHS Volleyball",
        description: "Cast your vote for the 2025 CBHS volleyball team awards. Your voice matters!",
        ogImage: "https://tpexxryoxtbfirceuhxf.supabase.co/storage/v1/object/public/firmgreeter/CBHS%20logo.webp",
        twitterImage: "https://tpexxryoxtbfirceuhxf.supabase.co/storage/v1/object/public/firmgreeter/CBHS%20logo.webp"
      };
      redirectUrl = 'https://everpeakai.com/cbhs';
      canonicalUrl = 'https://everpeakai.com/cbhs';
    } else if (route.startsWith('/waterwisefl')) {
      metaTags = {
        title: "WaterWise FL | Water Conservation Campaign",
        description: "WaterWise FL water conservation campaign dashboard and analytics.",
        ogImage: "https://tpexxryoxtbfirceuhxf.supabase.co/storage/v1/object/public/firmgreeter/waterwise-logo-full.png",
        twitterImage: "https://tpexxryoxtbfirceuhxf.supabase.co/storage/v1/object/public/firmgreeter/waterwise-logo-full.png"
      };
      redirectUrl = 'https://everpeakai.com/waterwisefl';
      canonicalUrl = 'https://everpeakai.com/waterwisefl';
    } else {
      // Default EverPeakAI meta tags
      metaTags = {
        title: "EverPeakAI | ROI-Based AI Systems for SMBs",
        description: "Automate growth with AI systems built for speed, retention, and ROI — done-for-you, measurable, and built to scale.",
        ogImage: "/evp-logo-large.png",
        twitterImage: "/evp-logo-large.png"
      };
      canonicalUrl = 'https://everpeakai.com';
    }

    // Generate HTML with injected meta tags
    const metaRefresh = redirectUrl ? `<meta http-equiv="refresh" content="0;url=${redirectUrl}" />` : '';
    
    const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    ${metaRefresh}
    <title>${metaTags.title}</title>
    <meta name="description" content="${metaTags.description}">
    <meta name="author" content="EverPeakAI" />
    
    <!-- Open Graph Meta Tags -->
    <meta property="og:type" content="website" />
    <meta property="og:title" content="${metaTags.title}">
    <meta property="og:description" content="${metaTags.description}">
    <meta property="og:image" content="${metaTags.ogImage}" />

    <!-- Twitter Card Meta Tags -->
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:site" content="@lovable_dev" />
    <meta name="twitter:title" content="${metaTags.title}">
    <meta name="twitter:description" content="${metaTags.description}">
    <meta name="twitter:image" content="${metaTags.twitterImage}" />
    
    <link rel="canonical" href="${canonicalUrl}" />
    
    <!-- Schema.org structured data -->
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "EverPeakAI",
      "description": "ROI-focused AI implementation for small businesses",
      "url": "https://lovable.dev/projects/f3fb28c9-288c-4ea1-8235-b3843133775e",
      "logo": "https://lovable.dev/opengraph-image-p98pqg.png",
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+1-555-123-4567",
        "contactType": "sales"
      },
      "sameAs": [
        "https://linkedin.com/company/everpeakai",
        "https://youtube.com/@everpeakai"
      ]
    }
    </script>
    
    <!-- Google Fonts - Inter -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    
    <!-- Calendly widget CSS and script -->
    <link href="https://assets.calendly.com/assets/external/widget.css" rel="stylesheet">
    <script type="text/javascript" src="https://assets.calendly.com/assets/external/widget.js" async></script>
  
    <link rel="icon" type="image/x-icon" href="https://storage.googleapis.com/gpt-engineer-file-uploads/9hYNqphNHRg5fgHBefQjlf4okKf1/uploads/1759820685925-EVP-icon-color-small.png">
  </head>

  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>`;

    console.log(`[v2.0] Returning HTML for route: ${route} with title: ${metaTags.title}`);

    return new Response(html, {
      headers: {
        'Content-Type': 'text/html',
        ...corsHeaders
      }
    });
  } catch (error) {
    console.error('Error in meta-tags function:', error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});
