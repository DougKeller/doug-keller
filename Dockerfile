# Static site image. Build the pages first (npm ci && npm run build); this file only copies dist/,
# so the image build needs no network access.
FROM busybox@sha256:adfef5f4800c15bc6e1abf1ea2c6545cf9b4584b28d35014f5b9cd9569b17cdb
COPY httpd.conf /etc/httpd.conf
COPY dist/ /www/
USER 65534:65534
EXPOSE 8080
CMD ["httpd", "-f", "-p", "8080", "-h", "/www", "-c", "/etc/httpd.conf"]
