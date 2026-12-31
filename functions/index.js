// The home page ("/") on Fatto!'s own address.
//
// fattomarketing.it and sinadehesh.com are the same Cloudflare Pages site. This
// small program runs only when somebody opens "/":
//   fattomarketing.it       shows the Italian Fatto! page, and the address stays
//   www.fattomarketing.it   goes to fattomarketing.it
//   any other address       gets its normal home page, unchanged
// Every other page is still a plain file, so no program runs for it.

const FATTO = "fattomarketing.it";

export async function onRequest(context) {
  const url = new URL(context.request.url);

  if (url.hostname === `www.${FATTO}`) {
    url.hostname = FATTO;
    return Response.redirect(url.toString(), 301);
  }
  if (url.hostname === FATTO) {
    return context.env.ASSETS.fetch(new Request(new URL("/it/fatto", url), context.request));
  }
  return context.next();
}
