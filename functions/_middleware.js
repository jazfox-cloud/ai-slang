export async function onRequest(context) {
  const url = new URL(context.request.url);
  const host = url.hostname.toLowerCase();
  let shouldRedirect = false;

  if (host === "www.ai-slang.com" || host === "aislanghub.com" || host === "www.aislanghub.com") {
    url.hostname = "ai-slang.com";
    shouldRedirect = true;
  }

  const lowerPath = url.pathname.toLowerCase();
  if (lowerPath === "/terms/ai-generated-content-disclosure" ||
      lowerPath === "/terms/ai-generated-content-disclosure.html" ||
      lowerPath === "/terms/ai-content-disclosure.html") {
    url.pathname = "/terms/ai-content-disclosure";
    shouldRedirect = true;
  } else if (lowerPath === "/terms.html" || lowerPath === "/terms") {
    url.pathname = "/terms-of-use";
    shouldRedirect = true;
  } else if (lowerPath === "/zh" || lowerPath === "/zh/index.html" || lowerPath === "/zh/index") {
    url.pathname = "/zh/";
    shouldRedirect = true;
  } else if (lowerPath.endsWith(".html")) {
    url.pathname = lowerPath === "/index.html"
      ? "/"
      : lowerPath.slice(0, -5);
    shouldRedirect = true;
  }

  if (shouldRedirect) {
    return Response.redirect(url.toString(), 301);
  }

  return context.next();
}
