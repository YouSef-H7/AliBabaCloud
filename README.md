# Alibaba Cloud Deployment Test

This is a minimal Node.js application designed for testing deployment on Alibaba Cloud ECS.

## Project Structure

- `server.js`: Express.js backend
- `public/`: Static frontend files (HTML, CSS, JS)
- `Dockerfile`: Docker configuration
- `docker-compose.yml`: Docker Compose configuration

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the server:
   ```bash
   node server.js
   ```

3. Open http://localhost:3000 in your browser.

## Docker Deployment

### Build and Run with Docker

1. Build the image:
   ```bash
   docker build -t alibaba-test-app .
   ```

2. Run the container:
   ```bash
   docker run -p 3000:3000 alibaba-test-app
   ```

### Using Docker Compose

1. Start the service:
   ```bash
   docker-compose up -d
   ```

2. Stop the service:
   ```bash
   docker-compose down
   ```

## Alibaba Cloud ECS Quick Deploy

1. **Launch ECS Instance**:
   - OS: Alibaba Cloud Linux 3 or Ubuntu 22.04
   - Security Group: Allow Inbound TCP 80 and 22 (SSH)

2. **Connect to ECS**:
   ```bash
   ssh root@<your-ecs-public-ip>
   ```

3. **Install Docker**:
   ```bash
   # For Alibaba Cloud Linux 3 / CentOS
   yum install -y docker
   systemctl start docker
   systemctl enable docker
   
   # For Ubuntu
   apt-get update
   apt-get install -y docker.io
   ```

4. **Install Docker Compose** (if not included):
   ```bash
   curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
   chmod +x /usr/local/bin/docker-compose
   ```

5. **Deploy App**:
   - Copy project files to ECS (e.g., using `scp` or `git clone`).
   - Run:
     ```bash
     docker-compose up -d --build
     ```

6. **Verify**:
   - Visit `http://<your-ecs-public-ip>`
