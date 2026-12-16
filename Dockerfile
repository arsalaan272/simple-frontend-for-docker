FROM nodejs:latest

WORKDIR /app

COPY package.json package-lock.json app.js frontend /app

CMD ["npm", "i", "cors", "express"]

