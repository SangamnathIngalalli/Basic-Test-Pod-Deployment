FROM mcr.microsoft.com/playwright:v1.61.0-jammy

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

RUN chown -R pwuser:pwuser /app

USER pwuser

CMD ["npx","playwright","test"]
