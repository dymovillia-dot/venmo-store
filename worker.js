export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/") {
      return new Response("VENMO STORE BOT ONLINE");
    }

    return new Response("Not found", { status: 404 });
  }
};