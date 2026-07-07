FROM nginx:1.27-alpine
COPY frontend/ /usr/share/nginx/html
COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf
RUN printf "window.__PLATFORM_API_BASE_URL__ = '/api/platform';\n" > /usr/share/nginx/html/env.js
EXPOSE 80
