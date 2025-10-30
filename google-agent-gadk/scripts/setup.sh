#!/bin/bash

# Update package list and install necessary dependencies
sudo apt update
sudo apt install -y curl git

# Install Node.js and npm
curl -fsSL https://deb.nodesource.com/setup_16.x | sudo -E bash -
sudo apt install -y nodejs

# Install project dependencies
npm install

# Additional setup steps can be added here
echo "Setup completed successfully."