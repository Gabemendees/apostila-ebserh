function preserveEbserhQuery(url){const u=new URL(url);new URLSearchParams(location.search).forEach((v,k)=>u.searchParams.set(k,v));return u.href;}
