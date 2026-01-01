FROM node:20-alpine

# Create app directory
WORKDIR /app

# Install app dependencies
# A wildcard is used to ensure both package.json AND package-lock.json are copied
COPY package*.json ./

# Install dependencies (using npm ci for faster, reliable builds)
# We use --omit=dev to avoid installing devDependencies in production
RUN npm ci --omit=dev

# Copy app source
COPY . .

# Expose the port the app runs on
EXPOSE 3000

# Use non-root user for better security
USER node

# Start the application
CMD [ "node", "server.js" ]
