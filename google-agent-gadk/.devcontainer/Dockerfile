FROM node:16

# Set the working directory
WORKDIR /workspace

# Copy package.json and install dependencies
COPY package.json ./
RUN npm install

# Copy the rest of the application code
COPY . .

# Expose any necessary ports (if applicable)
# EXPOSE 3000

# Command to run the application
CMD ["npm", "start"]