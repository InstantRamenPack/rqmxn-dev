export default {
  fetch(request) {
    const source = new URL(request.url);
    const destination = new URL('https://dawteam.com');
    destination.pathname = source.pathname;
    destination.search = source.search;
    return Response.redirect(destination, 301);
  },
};
