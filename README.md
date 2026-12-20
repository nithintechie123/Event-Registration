# DevOps Lab – Event Registration Application

A simple Event Registration web application developed as part of the MCA DevOps Lab practicals. This project demonstrates the complete development and deployment workflow using Git, GitHub, Jenkins, Docker, Kubernetes and Selenium.

The application allows users to register for events by providing their name, email, phone number, event date and preferred event.

## Project Overview

**Project Name:** Event Registration Application

**Purpose:** To understand and implement important DevOps concepts through practical exercises.

**Application Type:** Static Web Application

**Deployment:** Docker and Kubernetes

**Testing:** Selenium WebDriver

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Application styling |
| JavaScript | Form validation and functionality |
| Git | Version control |
| GitHub | Source code management |
| Jenkins | Continuous Integration |
| Docker | Application containerization |
| Kubernetes | Container orchestration |
| Selenium WebDriver | Browser automation testing |
| Node.js | Running Selenium test scripts |
| Google Chrome | Browser for automated testing |
| VS Code | Development environment |

## Project Structure

```text
Event Registration/
│
├── index.html
├── style.css
├── script.js
├── Dockerfile
├── deployment.yaml
├── service.yaml
├── README.md
│
└── SeleniumLab/
    ├── package.json
    ├── package-lock.json
    ├── test.js
    ├── index.html
    ├── style.css
    ├── script.js
    ├── calculator-test.js
    └── event-registration-test.js
```

## Application Features

- User registration form.
- Full name and email input fields.
- Phone number validation (10 digits).
- Event date selection.
- Event selection:
  - Tech Fest
  - Hackathon
  - Workshop
- Success message after registration.
- Form reset after successful submission.
- Browser-based form validation.

## DevOps Lab Experiments

This project covers the following 12 experiments:

### Experiment 1: Develop a Simple Event Registration Form

Created an event registration form using HTML, CSS and JavaScript.

**Features:**
- User input fields.
- Event selection dropdown.
- Phone number validation.
- Registration success message.

### Experiment 2: Explore Git and GitHub Commands

Practised commonly used Git and GitHub commands.

```bash
git --version
git config --global user.name "Your Name"
git config --global user.email "your-email@example.com"

git init
git status
git add .
git commit -m "Initial commit"
git log
git branch
git switch -c feature-branch
git push
git pull
git clone <repository-url>
```

**Concepts learned:**
- Version control.
- Repository creation.
- Branching and merging.
- Commit management.
- Remote repositories.

### Experiment 3: Source Code Management Using GitHub

Uploaded the Event Registration application to GitHub.

**Activities performed:**
- Created a GitHub repository.
- Connected the local project to GitHub.
- Pushed source code.
- Created a feature branch.
- Modified the registration form.
- Created and merged a Pull Request.

### Experiment 4: Jenkins Installation and Setup

Installed and configured Jenkins on Windows.

**Activities performed:**
- Started Jenkins.
- Accessed Jenkins Dashboard.
- Created a Freestyle Project.
- Configured a build step.
- Executed the first Jenkins build.
- Checked Console Output.

Jenkins Dashboard:

```text
http://localhost:8080
```

### Experiment 5: Continuous Integration Using Jenkins

Integrated Jenkins with the Event Registration GitHub repository.

**Activities performed:**
- Installed Jenkins Git plugin.
- Configured GitHub repository URL.
- Configured the main branch.
- Configured Poll SCM.
- Added Windows batch build commands.
- Executed builds automatically after source code changes were detected.

**Example Poll SCM schedule:**

```text
H/2 * * * *
```

This experiment demonstrated Continuous Integration through automated source code retrieval and builds.

### Experiment 6: Explore Docker Commands

Installed Docker Desktop and practised Docker commands.

**Commands practised:**

```bash
docker --version
docker pull nginx
docker images
docker ps
docker ps -a
docker run -d -p 8082:80 --name mynginx nginx
docker stop mynginx
docker start mynginx
docker restart mynginx
docker logs mynginx
docker inspect mynginx
docker stats
docker rm -f mynginx
docker rmi nginx
docker system df
```

**Concepts learned:**
- Docker images.
- Containers.
- Port mapping.
- Container lifecycle management.
- Docker logs and inspection.

### Experiment 7: Containerize the Event Registration Application

Created a Dockerfile to package the Event Registration application into a Docker image.

**Dockerfile:**

```dockerfile
FROM nginx:alpine

COPY . /usr/share/nginx/html/

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

**Build Docker image:**

```bash
docker build -t event-registration:v1 .
```

**Run the container:**

```bash
docker run -d -p 8083:80 --name event-app event-registration:v1
```

**Access the application:**

```text
http://localhost:8083
```

### Experiment 8: Integrate Kubernetes with Docker

Enabled Kubernetes through Docker Desktop.

Created Kubernetes Deployment and Service configuration files.

**Deployment configuration:**

File: `deployment.yaml`

- Deployment name: `event-registration`
- Container name: `event-container`
- Docker image: `event-registration:v1`
- Initial replicas: 2 (later scaled to 4)
- Container port: 80

**Service configuration:**

File: `service.yaml`

- Service name: `event-service`
- Service type: NodePort
- Service port: 80
- Target port: 80
- NodePort: 30081

**Apply configurations:**

```bash
kubectl apply -f deployment.yaml
kubectl apply -f service.yaml
```

**Verify resources:**

```bash
kubectl get deployments
kubectl get pods
kubectl get services
```

**Access through port forwarding:**

```bash
kubectl port-forward service/event-service 30081:80
```

Open:

```text
http://localhost:30081
```

Keep the port-forward terminal running while accessing the application.

### Experiment 9: Automate Container Deployment Using Kubernetes

Practised Kubernetes deployment management and application updates.

**Activities performed:**
- Scaled the application to four replicas.
- Updated the application version.
- Built a new Docker image.
- Updated the Kubernetes Deployment.
- Monitored rollout status.
- Checked rollout history.
- Performed rollback.

**Scale deployment:**

```bash
kubectl scale deployment event-registration --replicas=4
```

**Update application:**

```bash
docker build -t event-registration:v2 .
kubectl apply -f deployment.yaml
```

Ensure that `deployment.yaml` references `event-registration:v2` before applying it.

**Check rollout:**

```bash
kubectl rollout status deployment/event-registration
```

**View rollout history:**

```bash
kubectl rollout history deployment/event-registration
```

**Rollback:**

```bash
kubectl rollout undo deployment/event-registration
```

**Verify deployment:**

```bash
kubectl get deployments
kubectl get pods
```

### Experiment 10: Install and Explore Selenium

Installed Selenium WebDriver using Node.js and npm.

**Installation:**

```bash
npm init -y
npm install selenium-webdriver
```

**Created a JavaScript program to:**
- Launch Google Chrome.
- Open Google.
- Retrieve the page title.
- Retrieve the current URL.
- Close the browser.

**Execute:**

```bash
node test.js
```

Selenium Manager automatically manages the required ChromeDriver in the tested environment.

### Experiment 11: Develop a JavaScript Program and Test Using Selenium

Developed a calculator application using HTML, CSS and JavaScript.

**Calculator operations:**
- Addition.
- Subtraction.
- Multiplication.
- Division.
- Division-by-zero handling.

Created `calculator-test.js` using Selenium WebDriver and Node.js assertions.

**Execute:**

```bash
node calculator-test.js
```

Used Selenium methods:

```javascript
driver.get()
driver.findElement()
sendKeys()
click()
getText()
driver.quit()
```

Used Node.js assertions to verify expected calculation results.

### Experiment 12: Develop Selenium Test Cases for a Containerized Application

Developed automated Selenium test cases for the Event Registration application deployed using Docker and Kubernetes.

**Application URL:**

```text
http://localhost:30081
```

**Testing file:**

```text
SeleniumLab/event-registration-test.js
```

**Test cases implemented:**

| Test Case | Description |
|---|---|
| Test Case 1 | Successful event registration |
| Test Case 2 | Verify form reset |
| Test Case 3 | Invalid phone number validation |
| Test Case 4 | Missing required field validation |

**Execute Selenium tests:**

```bash
node event-registration-test.js
```

**Expected output:**

```text
Application opened successfully.
Test Case 1: Successful Registration - PASS
Test Case 2: Form Reset - PASS
Test Case 3: Invalid Phone Number - PASS
Test Case 4: Missing Required Field - PASS

All Selenium test cases completed successfully!
```

All four test cases were successfully executed.

## Application Architecture

The following diagram illustrates the application deployment and testing flow.

```text
              Developer
                  |
                  v
             Git / GitHub
                  |
                  v
               Jenkins
          Continuous Integration
                  |
                  v
                Docker
           Docker Image Build
                  |
                  v
              Kubernetes
             Deployment
                  |
                  v
           Kubernetes Service
                  |
                  v
        Event Registration App
             (Nginx)
                  |
                  v
            Chrome Browser
                  ^
                  |
          Selenium WebDriver
          Automated Testing
```

**Note:** The Jenkins practical demonstrated GitHub integration and automated builds. Docker and Kubernetes deployment and Selenium testing were performed in subsequent experiments.

## Important Commands Reference

### Git Commands

```bash
git init
git status
git add .
git commit -m "Commit message"
git log
git branch
git switch -c branch-name
git merge branch-name
git remote -v
git push origin main
git pull origin main
```

### Docker Commands

```bash
docker images
docker ps
docker ps -a
docker build -t event-registration:v2 .
docker run -d -p 8083:80 --name event-app event-registration:v2
docker stop event-app
docker start event-app
docker logs event-app
docker inspect event-app
docker rm -f event-app
```

### Kubernetes Commands

```bash
kubectl get nodes
kubectl get deployments
kubectl get pods
kubectl get services
kubectl describe deployment event-registration
kubectl apply -f deployment.yaml
kubectl apply -f service.yaml
kubectl scale deployment event-registration --replicas=4
kubectl rollout status deployment/event-registration
kubectl rollout history deployment/event-registration
kubectl rollout undo deployment/event-registration
kubectl port-forward service/event-service 30081:80
```

### Selenium Commands

```bash
npm install selenium-webdriver
node test.js
node calculator-test.js
node event-registration-test.js
```

## How to Run the Project

### Prerequisites

Install the following software:

1. Node.js and npm.
2. Git.
3. Docker Desktop.
4. Visual Studio Code.
5. Google Chrome.
6. Jenkins.
7. Kubernetes enabled in Docker Desktop.

### Run the application using Docker

Open PowerShell in the project root directory.

Build the Docker image:

```bash
docker build -t event-registration:v2 .
```

Run the application:

```bash
docker run -d -p 8083:80 --name event-app event-registration:v2
```

Open:

```text
http://localhost:8083
```

### Run the application using Kubernetes

Apply the Kubernetes configurations:

```bash
kubectl apply -f deployment.yaml
kubectl apply -f service.yaml
```

Start port forwarding:

```bash
kubectl port-forward service/event-service 30081:80
```

Open:

```text
http://localhost:30081
```

### Run Selenium Automation Tests

Open another terminal and navigate to the SeleniumLab directory:

```bash
cd "D:\MCA SEM 3\Devops Lab\Event Registration\SeleniumLab"
```

Install dependencies if necessary:

```bash
npm install
```

Run the Event Registration Selenium tests:

```bash
node event-registration-test.js
```

## Learning Outcomes

After completing these practical experiments, the following concepts were learned:

- Creating web applications using HTML, CSS and JavaScript.
- Managing source code using Git and GitHub.
- Understanding branching, merging and Pull Requests.
- Configuring Jenkins for Continuous Integration.
- Building and managing Docker images and containers.
- Containerizing web applications.
- Deploying applications using Kubernetes.
- Managing Pods, Deployments and Services.
- Performing rolling updates and rollbacks.
- Automating browser testing using Selenium WebDriver.
- Integrating automated testing with containerized applications.

## Conclusion

The DevOps Lab practicals provided hands-on experience with the software development and deployment lifecycle.

The Event Registration application was developed, managed using GitHub, integrated with Jenkins, containerized using Docker, deployed using Kubernetes and tested using Selenium WebDriver.

This project demonstrates the practical application of important DevOps tools and concepts in a simple web application.

---

**Project:** Event Registration Application  
**Academic Program:** Master of Computer Applications (MCA)  
**Subject:** DevOps Lab  
**Development Environment:** Windows + VS Code
**Developed By:** Nithin Kumar Gorintala