FROM node:24-bookworm-slim
WORKDIR /app
COPY package.json ./
COPY public ./public
COPY server ./server
COPY migrations ./migrations
RUN mkdir -p /app/data && chown -R node:node /app/data
USER node
ENV PORT=3000
ENV DATABASE_PATH=/app/data/visits.sqlite
EXPOSE 3000
VOLUME ["/app/data"]
CMD ["node", "server/node.mjs"]
