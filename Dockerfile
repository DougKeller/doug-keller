# The site's image, built from source: the checks, then the pages, then a small web server
# holding only what was built. The home server's cluster builds it from master
# (deploy/images.txt), so a failing check or build means no deploy.
FROM node@sha256:83d923b3c7447fd998cbada9d918d67f64efc7375a104f4ce681f0e8cd496400 AS build
# node:22-alpine
WORKDIR /src
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run check && npm run build

FROM busybox@sha256:adfef5f4800c15bc6e1abf1ea2c6545cf9b4584b28d35014f5b9cd9569b17cdb
COPY httpd.conf /etc/httpd.conf
COPY --from=build /src/dist/ /www/
COPY --from=build /src/dist-directory/ /directory/
USER 65534:65534
EXPOSE 8080 8081
# Two servers in one container: the public site on 8080, and the signed-in directory on 8081 from
# its own folder. The tunnel sends directory.doug-keller.com to 8081, behind the sign-in gate.
CMD ["sh", "-c", "httpd -p 8081 -h /directory -c /etc/httpd.conf && exec httpd -f -p 8080 -h /www -c /etc/httpd.conf"]
