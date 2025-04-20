FROM node:20

WORKDIR /var/www/app

# Install dependencies
COPY package*.json ./
RUN npm install

# Copy the rest of the application code
COPY . .

# Run the build
RUN npm run build

CMD ["npm", "run", "dev", "build"]
