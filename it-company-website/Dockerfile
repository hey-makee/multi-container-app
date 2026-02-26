# Use Node.js Version 20 Alpine for minimal footprint
FROM node:20-alpine

# Set Working Directory inside the container
WORKDIR /app

# Copy package dependencies
COPY package*.json ./

# Install Node dependencies
RUN npm install

# Copy application code
COPY . .

# Expose port (Defined in compose)
EXPOSE 3000

# Command to run the Express API
CMD ["npm", "start"]
