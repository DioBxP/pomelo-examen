FROM node:24-alpine
WORKDIR /app
COPY . .
# Si una prueba falla, la imagen no se construye.
RUN npm test && npm run build
ENV HOST=0.0.0.0 PORT=3000
EXPOSE 3000
USER node
CMD ["node", "server/local.mjs"]
