FROM nginx:latest

COPY ./docker/nginx/conf/default.conf.template /etc/nginx/conf.d/default.conf.template
COPY ./docker/nginx/start.sh /start.sh

RUN chmod +x /start.sh

CMD ["/start.sh"]