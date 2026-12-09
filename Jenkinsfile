pipeline {
    agent {
        docker {
            // Match this tag to your @playwright/test version in package.json
            image 'mcr.microsoft.com/playwright:v1.49.0-noble'
            args '--ipc=host'
        }
    }

    environment {
        CI = 'true'
ENV = 'qa' // Loads config/qa.env
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Run Playwright Tests') {
            steps {
                sh 'npx playwright test'
            }
        }
    }

    post {
        always {
            // Publish JUnit test results in Jenkins UI
            junit allowEmptyResults: true, testResults: 'test-results/junit.xml'

            // Archive HTML report and failure traces
            archiveArtifacts artifacts: 'playwright-report/**, test-results/**', allowEmptyArchive: true
        }
    }
}