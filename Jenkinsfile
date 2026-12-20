pipeline {
    agent any

    stages {

        stage('Checkout') {
            steps {
                echo 'Downloading project from GitHub'
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                bat 'npm ci'
                bat 'npx playwright install'
            }
        }

        stage('Test Execution') {
            steps {
                bat 'npx playwright test'
            }
        }
        stage('Generate Allure Report') {
            steps {
                bat 'npx allure generate allure-results --clean -o allure-report'
            }
        }
    }

    // BUILD NOTIFICATIONS
    post {

        success {
            echo '================================'
            echo 'BUILD SUCCESS!'
            echo 'Playwright Automation Tests Passed'
            echo '================================'
        }

        failure {
            echo '================================'
            echo 'BUILD FAILURE!'
            echo 'Please check the failed test cases'
            echo '================================'
        }

        unstable {
            echo 'BUILD UNSTABLE!'
        }

        aborted {
            echo 'BUILD ABORTED!'
        }

        always {
             echo 'Publishing Allure Report'

            allure([
                results: [[path: 'allure-results']]
            ])
            echo 'Pipeline execution completed'
            echo "Build Number: ${BUILD_NUMBER}"
            echo "Build Status: ${currentBuild.currentResult}"
            echo "Build URL: ${BUILD_URL}"
        }
    }
}