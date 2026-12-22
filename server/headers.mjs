export const securityHeaders=Object.freeze({
 'content-type':'text/html; charset=utf-8','cache-control':'no-cache',
 'x-content-type-options':'nosniff','referrer-policy':'no-referrer',
 'x-robots-tag':'noindex, nofollow','permissions-policy':'camera=(),geolocation=(),microphone=(self)',
 'Content-Security-Policy':"default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; media-src data: blob:; connect-src 'self'; frame-src 'self'; frame-ancestors 'self'; base-uri 'none'; form-action 'self'"
});
export const pagePath=path=>path==='/'||path==='/game.html'?'game.html':path==='/art.html'?'art.html':path==='/sound.html'?'sound.html':path==='/school.html'?'school.html':null;
export function failure(status,text){return Response.json({error:text},{status,headers:{'cache-control':'no-store','x-content-type-options':'nosniff'}});}
