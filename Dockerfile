# Static site image. Build the pages first (npm ci && npm run build); this file only copies dist/,
# so the image build needs no network access.
FROM busybox@sha256:adfef5f4800c15bc6e1abf1ea2c6545cf9b4584b28d35014f5b9cd9569b17cdb
COPY httpd.conf /etc/httpd.conf
COPY dist/ /www/
COPY dist-directory/ /directory/
USER 65534:65534
EXPOSE 8080 8081
# Two servers in one container: the public site on 8080, and the signed-in directory on 8081 from
# its own folder. The tunnel sends directory.doug-keller.com to 8081, behind the sign-in gate.
CMD ["sh", "-c", "httpd -p 8081 -h /directory -c /etc/httpd.conf && exec httpd -f -p 8080 -h /www -c /etc/httpd.conf"]
