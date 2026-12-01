pipeline {
    agent any 
    
    options {
        copyArtifactPermission('CD-React-App')
    }

    tools {
        nodejs 'NodeJS-24' 
    }

    environment {
        CI = 'true'
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install and Test') {
            steps {
                sh 'npm install --legacy-peer-deps'
                // Combining test and coverage (assuming your package.json handles this)
                sh 'npm run test:coverage' 
                sh 'npm install --include=dev'
            }
        }

        stage('Generate Coverage') {
            steps {
                archiveArtifacts artifacts: 'coverage/lcov.info', allowEmptyArchive: false
            }
        }

        stage('SonarQube Analysis') {
            // ONLY run on the main branch
            when { branch 'main' }
            environment {
                // MUST MATCH THE NAME IN JENKINS TOOLS
                scannerHome = tool 'SonarScanner' 
            }
            steps {
                // MUST MATCH THE NAME IN JENKINS SYSTEM CONFIG
                withSonarQubeEnv('SonarQube-Lab') { 
                     sh "${scannerHome}/bin/sonar-scanner"
                }
            }
        }

        stage('Quality Gate') {
            when { branch 'main' }
            steps {
                timeout(time: 5, unit: 'MINUTES') {
                    waitForQualityGate abortPipeline: true
                }
            }
        }

        stage('Build') {
            when { anyOf { branch 'main'; branch 'develop' } }
            steps {
               withEnv(['NODE_ENV=production']) {
                    sh 'npm run build'
               }
            }
        }

        stage('Archive Artifact') {
            when { branch 'main' }
            steps {
                sh 'tar -czf react-app-${BUILD_NUMBER}.tar.gz Dockerfile dist'
                archiveArtifacts artifacts: "react-app-${BUILD_NUMBER}.tar.gz", fingerprint: true
            }
        }
    }
}
