
# Use the official Node.js image
FROM node:18

# Set working directory inside the container
WORKDIR /usr/src/app

# Copy package files first to leverage Docker cache
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the remaining source code
COPY . .

# Expose application port
EXPOSE 5501

# Start the application
CMD ["npm", "run", "dev"]



